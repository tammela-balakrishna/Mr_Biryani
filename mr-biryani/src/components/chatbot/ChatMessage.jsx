import { useEffect, useRef, useState } from 'react'
import ChatErrorState from './ChatErrorState'
import FeedbackActions from './FeedbackActions'
import SourceReferences from './SourceReferences'

function formatTime(timestamp) {
  return new Intl.DateTimeFormat(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(timestamp))
}

export default function ChatMessage({
  message,
  isWelcome,
  isSending,
  onRetry,
  onFeedback,
}) {
  const [copyError, setCopyError] = useState('')
  const [copied, setCopied] = useState(false)
  const copyTimer = useRef(null)
  const isAssistant = message.role === 'assistant'
  let responseBadge = null
  if (message.responseStatus === 'complete') {
    if (message.citations?.length) {
      responseBadge = 'KNOWLEDGE BASE'
    } else if (message.answerKind === 'ABSTAIN') {
      responseBadge = 'NO VERIFIED MATCH'
    } else if (message.answerKind === 'LOGIN_REQUIRED') {
      responseBadge = 'SIGN-IN REQUIRED'
    } else if (message.answerKind === 'PERSONAL_STATUS') {
      responseBadge = 'ACCOUNT STATUS'
    } else {
      responseBadge = 'LIVE RESPONSE'
    }
  }

  useEffect(() => () => window.clearTimeout(copyTimer.current), [])

  async function copyMessage() {
    if (!navigator.clipboard?.writeText) {
      setCopyError('Copy is unavailable in this browser.')
      return
    }

    try {
      await navigator.clipboard.writeText(message.content)
      setCopied(true)
      setCopyError('')
      window.clearTimeout(copyTimer.current)
      copyTimer.current = window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopyError('The message could not be copied. Check browser permissions.')
    }
  }

  if (message.responseStatus === 'pending') return null

  return (
    <article
      className={`chatbot-message ${isAssistant ? 'chatbot-message--assistant' : 'chatbot-message--user'}`}
      aria-label={`${isAssistant ? 'Mr. Biryani AI' : 'You'} message`}
    >
      <div className="chatbot-message-bubble">
        <div className="chatbot-message-heading">
          <span>{isAssistant ? 'Mr. Biryani AI' : 'You'}</span>
          {isAssistant && responseBadge && (
            <span className="chatbot-response-badge">{responseBadge}</span>
          )}
        </div>

        {message.responseStatus === 'error' ? (
          <ChatErrorState
            message={message.content}
            onRetry={() => onRetry(message.id)}
            disabled={isSending}
          />
        ) : (
          <p className="chatbot-message-content">{message.content}</p>
        )}

        {message.responseStatus === 'complete' && (
          <SourceReferences citations={message.citations} />
        )}

        <div className="chatbot-message-footer">
          <time dateTime={message.createdAt}>{formatTime(message.createdAt)}</time>
          {isAssistant && !isWelcome && message.responseStatus === 'complete' && (
            <FeedbackActions
              feedback={message.feedback}
              disabled={message.feedbackPending}
              copied={copied}
              onFeedback={(feedback) => onFeedback(message.id, feedback)}
              onCopy={copyMessage}
            />
          )}
        </div>
        {copyError && <p className="chatbot-copy-error" role="status">{copyError}</p>}
        {message.feedbackError && (
          <p className="chatbot-copy-error" role="status">
            {message.feedbackError}
          </p>
        )}
        {message.feedback && (
          <p className="chatbot-feedback-confirmation" role="status">
            Thanks for your feedback.
          </p>
        )}
      </div>
    </article>
  )
}
