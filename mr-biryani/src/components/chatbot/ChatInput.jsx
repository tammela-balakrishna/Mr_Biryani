import { Send } from 'lucide-react'
import { useState } from 'react'

export default function ChatInput({ onSend, isSending, inputRef }) {
  const [value, setValue] = useState('')

  function submitMessage(event) {
    event?.preventDefault()
    if (!value.trim() || isSending) return
    if (onSend(value)) setValue('')
  }

  function handleKeyDown(event) {
    if (
      event.key === 'Enter' &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      submitMessage(event)
    }
  }

  return (
    <form className="chatbot-composer" onSubmit={submitMessage}>
      <label className="sr-only" htmlFor="mr-biryani-chat-input">
        Message to Mr. Biryani AI
      </label>
      <textarea
        ref={inputRef}
        id="mr-biryani-chat-input"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={handleKeyDown}
        maxLength={1000}
        rows={1}
        placeholder="Ask a question..."
        disabled={isSending}
        className="chatbot-input"
      />
      <button
        type="submit"
        disabled={!value.trim() || isSending}
        aria-label="Send message"
        title="Send message"
        className="chatbot-send-button"
      >
        <Send aria-hidden="true" size={18} />
      </button>
      <span className="chatbot-input-hint">Enter to send · Shift+Enter for a new line</span>
    </form>
  )
}
