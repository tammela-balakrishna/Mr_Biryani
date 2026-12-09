import { api } from '../api/client'

const CHAT_API = '/api/v1/chat'

export async function createChatSession() {
  const result = await api.post(`${CHAT_API}/sessions`, {})
  if (!result?.sessionId) {
    throw new Error('The assistant could not start a conversation.')
  }
  return result.sessionId
}

export async function sendChatMessage(sessionId, message) {
  const result = await api.post(
    `${CHAT_API}/sessions/${encodeURIComponent(sessionId)}/messages`,
    { message },
  )

  if (!result?.messageId || typeof result.answer !== 'string') {
    throw new Error('The assistant returned an invalid response.')
  }

  return {
    messageId: result.messageId,
    content: result.answer,
    answerKind: result.kind,
    citations: Array.isArray(result.citations) ? result.citations : [],
  }
}

export async function sendChatFeedback(sessionId, messageId, feedback) {
  const rating = feedback === 'like' ? 'UP' : 'DOWN'
  await api.post(
    `${CHAT_API}/sessions/${encodeURIComponent(sessionId)}/messages/${encodeURIComponent(messageId)}/feedback`,
    { rating },
  )
}

export function getChatErrorMessage(error) {
  if (error?.status === 429) {
    return 'This conversation has reached its message limit. Please try again later.'
  }
  if (error?.status === 503) {
    return 'The restaurant assistant is temporarily unavailable. Please try again shortly.'
  }
  return 'The assistant could not respond. Check your connection and try again.'
}
