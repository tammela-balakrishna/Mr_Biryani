package com.mrbiryani.chat;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import org.junit.jupiter.api.Test;

import tools.jackson.databind.ObjectMapper;

class GeminiLlmClientTest {

    private final GeminiLlmClient client =
            new GeminiLlmClient("test-key", "gemini-3.8-flash", new ObjectMapper());

    @Test
    void normalizesOptionalQuotesAroundApiKey() {
        assertThat(GeminiLlmClient.normalizeApiKey("  \"test-key\"  ")).isEqualTo("test-key");
        assertThat(GeminiLlmClient.normalizeApiKey("'test-key'")).isEqualTo("test-key");
        assertThat(GeminiLlmClient.normalizeApiKey(null)).isEmpty();
    }

    @Test
    void joinsTextPartsAndSkipsThinkingParts() {
        String response = """
                {
                  "candidates": [{
                    "content": {
                      "parts": [
                        {"text": "Grounded "},
                        {"text": "reasoning", "thought": true},
                        {"text": "answer."}
                      ]
                    }
                  }]
                }
                """;

        assertThat(client.extractText(response)).isEqualTo("Grounded answer.");
    }

    @Test
    void rejectsResponsesWithoutCandidateText() {
        assertThatThrownBy(() -> client.extractText("{\"candidates\":[]}"))
                .isInstanceOf(IllegalStateException.class)
                .hasMessage("Gemini response had no text");
    }

    @Test
    void rejectsMalformedResponses() {
        assertThatThrownBy(() -> client.extractText("not-json"))
                .isInstanceOf(IllegalStateException.class)
                .hasMessage("Gemini response was invalid JSON");
    }
}
