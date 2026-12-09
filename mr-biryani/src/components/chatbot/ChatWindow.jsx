import { useEffect, useRef } from 'react'
import ChatbotHeader from './ChatbotHeader'
import ChatInput from './ChatInput'
import ChatMessage from './ChatMessage'
import QuickSuggestions from './QuickSuggestions'
import TypingIndicator from './TypingIndicator'

export default function ChatWindow({
  messages,
  conversationId,
  isSending,
  isClosing,
  inputRef,
  onMinimize,
  onClose,
  onRestart,
  onSend,
  onRetry,
  onFeedback,
}) {
  const endRef = useRef(null)
  const showSuggestions = messages.length === 1

  useEffect(() => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth'
    endRef.current?.scrollIntoView({ behavior, block: 'end' })
  }, [messages, isSending])

  return (
    <section
      id="mr-biryani-chat"
      role="dialog"
      aria-modal="false"
      aria-labelledby="mr-biryani-chat-title"
      aria-describedby="mr-biryani-chat-disclaimer"
      aria-hidden={isClosing}
      inert={isClosing}
      data-conversation-id={conversationId}
      className={`chatbot-panel ${isClosing ? 'chatbot-panel--closing' : 'chatbot-panel--opening'}`}
    >
      <ChatbotHeader
        onMinimize={onMinimize}
        onClose={onClose}
        onRestart={onRestart}
      />

      <div
        className="chatbot-conversation"
        role="log"
        aria-live="polite"
        aria-relevant="additions text"
        aria-label="Conversation"
      >
        {messages.map((message, index) => (
          <ChatMessage
            key={message.id}
            message={message}
            isWelcome={index === 0}
            isSending={isSending}
            onRetry={onRetry}
            onFeedback={onFeedback}
          />
        ))}
        {showSuggestions && (
          <QuickSuggestions onSelect={onSend} disabled={isSending} />
        )}
        {isSending && <TypingIndicator />}
        <div ref={endRef} />
      </div>

      <ChatInput
        onSend={onSend}
        isSending={isSending}
        inputRef={inputRef}
      />
      <p id="mr-biryani-chat-disclaimer" className="chatbot-disclaimer">
        Answers use published restaurant information and may not reflect real-time
        availability. Please confirm current details with the restaurant.
      </p>
    </section>
  )
}
