import { useCallback, useRef, useState } from 'react'
import {
  createChatSession,
  getChatErrorMessage,
  sendChatFeedback,
  sendChatMessage,
} from '../services/chatbotService'

export const WELCOME_MESSAGE =
  "Namaste! 👋 Welcome to Mr. Biryani – House of Andhra Flavours. I'm your AI food assistant. How can I help you today?"

function createId() {
  return globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function createMessage(conversationId, role, content, responseStatus, values = {}) {
  return {
    id: createId(),
    conversationId,
    role,
    content,
    createdAt: new Date().toISOString(),
    citations: [],
    responseStatus,
    feedback: null,
    ...values,
  }
}

function createConversation() {
  const conversationId = createId()
  return {
    conversationId,
    messages: [
      createMessage(conversationId, 'assistant', WELCOME_MESSAGE, 'welcome'),
    ],
  }
}

export function useChatbot() {
  const [conversation, setConversation] = useState(createConversation)
  const [pendingMessageId, setPendingMessageId] = useState(null)
  const pendingRef = useRef(false)
  const requestGeneration = useRef(0)
  const sessionIdRef = useRef(null)
  const sessionRequestRef = useRef(null)

  const getSessionId = useCallback(async (generation) => {
    if (sessionIdRef.current) return sessionIdRef.current

    if (sessionRequestRef.current?.generation === generation) {
      return sessionRequestRef.current.promise
    }

    const request = {
      generation,
      promise: createChatSession(),
    }
    sessionRequestRef.current = request

    try {
      const sessionId = await request.promise
      if (requestGeneration.current !== generation) return null
      sessionIdRef.current = sessionId
      return sessionId
    } finally {
      if (sessionRequestRef.current === request) {
        sessionRequestRef.current = null
      }
    }
  }, [])

  const resolveAssistantMessage = useCallback(
    async (messageId, prompt, generation) => {
      try {
        const sessionId = await getSessionId(generation)
        if (generation !== requestGeneration.current || !sessionId) return

        const reply = await sendChatMessage(sessionId, prompt)
        if (generation !== requestGeneration.current) return

        setConversation((current) => ({
          ...current,
          messages: current.messages.map((message) =>
            message.id === messageId
              ? {
                  ...message,
                  content: reply.content,
                  answerKind: reply.answerKind,
                  citations: reply.citations,
                  serverMessageId: reply.messageId,
                  responseStatus: 'complete',
                }
              : message,
          ),
        }))
      } catch (error) {
        if (generation !== requestGeneration.current) return

        setConversation((current) => ({
          ...current,
          messages: current.messages.map((message) =>
            message.id === messageId
              ? {
                  ...message,
                  content: getChatErrorMessage(error),
                  responseStatus: 'error',
                }
              : message,
          ),
        }))
      } finally {
        if (generation === requestGeneration.current) {
          pendingRef.current = false
          setPendingMessageId(null)
        }
      }
    },
    [getSessionId],
  )

  const sendMessage = useCallback(
    (value) => {
      const prompt = value.trim()
      if (!prompt || pendingRef.current) return false

      pendingRef.current = true
      const generation = requestGeneration.current
      const userMessage = createMessage(
        conversation.conversationId,
        'user',
        prompt,
        'sent',
      )
      const assistantMessage = createMessage(
        conversation.conversationId,
        'assistant',
        '',
        'pending',
        { retryPrompt: prompt },
      )

      setConversation((current) => ({
        ...current,
        messages: [...current.messages, userMessage, assistantMessage],
      }))
      setPendingMessageId(assistantMessage.id)
      void resolveAssistantMessage(
        assistantMessage.id,
        prompt,
        generation,
      )
      return true
    },
    [conversation.conversationId, resolveAssistantMessage],
  )

  const retryMessage = useCallback(
    (messageId) => {
      if (pendingRef.current) return false

      const failedMessage = conversation.messages.find(
        (message) => message.id === messageId,
      )
      if (
        failedMessage?.responseStatus !== 'error' ||
        !failedMessage.retryPrompt
      ) {
        return false
      }

      pendingRef.current = true
      const generation = requestGeneration.current
      setPendingMessageId(messageId)
      setConversation((current) => ({
        ...current,
        messages: current.messages.map((message) =>
          message.id === messageId
            ? { ...message, content: '', responseStatus: 'pending' }
            : message,
        ),
      }))
      void resolveAssistantMessage(
        messageId,
        failedMessage.retryPrompt,
        generation,
      )
      return true
    },
    [conversation.messages, resolveAssistantMessage],
  )

  const setFeedback = useCallback(
    async (messageId, feedback) => {
      if (feedback !== 'like' && feedback !== 'dislike') return false

      const message = conversation.messages.find(
        (item) => item.id === messageId,
      )
      const sessionId = sessionIdRef.current
      if (
        !sessionId ||
        !message?.serverMessageId ||
        message.feedbackPending ||
        message.feedback === feedback
      ) {
        return false
      }

      setConversation((current) => ({
        ...current,
        messages: current.messages.map((item) =>
          item.id === messageId
            ? { ...item, feedbackPending: true, feedbackError: null }
            : item,
        ),
      }))

      try {
        await sendChatFeedback(sessionId, message.serverMessageId, feedback)
        setConversation((current) => ({
          ...current,
          messages: current.messages.map((item) =>
            item.id === messageId
              ? { ...item, feedback, feedbackPending: false }
              : item,
          ),
        }))
        return true
      } catch {
        setConversation((current) => ({
          ...current,
          messages: current.messages.map((item) =>
            item.id === messageId
              ? {
                  ...item,
                  feedbackPending: false,
                  feedbackError: 'Feedback could not be sent. Please try again.',
                }
              : item,
          ),
        }))
        return false
      }
    },
    [conversation.messages],
  )

  const restartConversation = useCallback(() => {
    requestGeneration.current += 1
    pendingRef.current = false
    sessionIdRef.current = null
    sessionRequestRef.current = null
    setPendingMessageId(null)
    setConversation(createConversation())
  }, [])

  return {
    conversationId: conversation.conversationId,
    messages: conversation.messages,
    isSending: pendingMessageId !== null,
    sendMessage,
    retryMessage,
    setFeedback,
    restartConversation,
  }
}
