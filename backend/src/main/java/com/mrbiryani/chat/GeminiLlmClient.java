package com.mrbiryani.chat;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;

import tools.jackson.core.JacksonException;
import tools.jackson.databind.ObjectMapper;

/**
 * Gemini generateContent adapter. The API key is read from the backend environment only.
 */
@Component
@ConditionalOnProperty(name = "app.chat.llm.provider", havingValue = "gemini", matchIfMissing = true)
public class GeminiLlmClient implements LlmClient {

    private static final String ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/models/";

    private final String apiKey;
    private final String model;
    private final ObjectMapper json;
    private final HttpClient http = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(5)).build();

    public GeminiLlmClient(@Value("${app.chat.llm.gemini.api-key:}") String apiKey,
            @Value("${app.chat.llm.gemini.model:gemini-3.8-flash}") String model, ObjectMapper json) {
        this.apiKey = normalizeApiKey(apiKey);
        this.model = model;
        this.json = json;
    }

    static String normalizeApiKey(String value) {
        String normalized = value == null ? "" : value.trim();
        if (normalized.length() >= 2) {
            char first = normalized.charAt(0);
            char last = normalized.charAt(normalized.length() - 1);
            if ((first == '"' && last == '"') || (first == '\'' && last == '\'')) {
                normalized = normalized.substring(1, normalized.length() - 1).trim();
            }
        }
        return normalized;
    }

    @Override
    public boolean enabled() {
        return !apiKey.isEmpty();
    }

    @Override
    public String complete(String system, String user) {
        if (!enabled()) throw new IllegalStateException("LLM provider is not configured");
        if (!model.matches("[A-Za-z0-9._-]+")) throw new IllegalStateException("Gemini model ID is invalid");

        String body = json.writeValueAsString(Map.of(
                "systemInstruction", Map.of("parts", List.of(Map.of("text", system))),
                "contents", List.of(Map.of("role", "user", "parts", List.of(Map.of("text", user)))),
                "generationConfig", Map.of("maxOutputTokens", 300)));
        HttpRequest request = HttpRequest.newBuilder(URI.create(ENDPOINT + model + ":generateContent"))
                .timeout(Duration.ofSeconds(15))
                .header("x-goog-api-key", apiKey)
                .header("content-type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(body))
                .build();
        try {
            HttpResponse<String> response = http.send(request, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() != 200) {
                throw new IllegalStateException("Gemini provider returned HTTP " + response.statusCode());
            }
            return extractText(response.body());
        } catch (IOException e) {
            throw new IllegalStateException("Gemini provider request failed", e);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new IllegalStateException("Gemini provider request interrupted", e);
        }
    }

    String extractText(String responseBody) {
        Map<?, ?> parsed;
        try {
            parsed = json.readValue(responseBody, Map.class);
        } catch (JacksonException e) {
            throw new IllegalStateException("Gemini response was invalid JSON", e);
        }

        Object candidatesValue = parsed.get("candidates");
        if (!(candidatesValue instanceof List<?> candidates) || candidates.isEmpty()
                || !(candidates.get(0) instanceof Map<?, ?> candidate)
                || !(candidate.get("content") instanceof Map<?, ?> content)
                || !(content.get("parts") instanceof List<?> parts)) {
            throw new IllegalStateException("Gemini response had no text");
        }

        String text = parts.stream()
                .filter(part -> part instanceof Map<?, ?>)
                .map(part -> (Map<?, ?>) part)
                .filter(part -> !Boolean.TRUE.equals(part.get("thought")))
                .map(part -> part.get("text"))
                .filter(String.class::isInstance)
                .map(String.class::cast)
                .collect(Collectors.joining())
                .trim();
        if (text.isEmpty()) throw new IllegalStateException("Gemini response had no text");
        return text;
    }
}
