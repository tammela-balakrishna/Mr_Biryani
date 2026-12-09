import { Bot } from 'lucide-react'

export default function ChatbotLauncher({ onClick, buttonRef }) {
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      aria-label="Ask Mr. Biryani AI"
      aria-haspopup="dialog"
      aria-expanded="false"
      aria-controls="mr-biryani-chat-shell"
      title="Ask Mr. Biryani AI"
      className="chatbot-launcher group"
    >
      <Bot aria-hidden="true" size={27} strokeWidth={1.8} />
      <span role="tooltip" className="chatbot-tooltip">
        Ask Mr. Biryani AI
      </span>
    </button>
  )
}
