import { Bot, Minus, RotateCcw, X } from 'lucide-react'
import { LogoBadge } from '../Logo'

function HeaderButton({ label, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="chatbot-icon-button"
    >
      {children}
    </button>
  )
}

export default function ChatbotHeader({
  onMinimize,
  onClose,
  onRestart,
}) {
  return (
    <header className="chatbot-header">
      <div className="flex min-w-0 items-center gap-2.5">
        <LogoBadge
          detail="simple"
          title="Mr. Biryani"
          className="h-10 w-10 shrink-0"
        />
        <span className="chatbot-header-avatar" aria-hidden="true">
          <Bot size={19} />
        </span>
        <div className="min-w-0">
          <h2 id="mr-biryani-chat-title" className="chatbot-header-title">
            Mr. Biryani AI Assistant
          </h2>
          <p className="chatbot-header-subtitle">
            Your personal food and restaurant assistant
          </p>
        </div>
      </div>
      <div className="chatbot-header-actions">
        <HeaderButton label="Restart conversation" onClick={onRestart}>
          <RotateCcw size={17} />
        </HeaderButton>
        <HeaderButton label="Minimize chat" onClick={onMinimize}>
          <Minus size={19} />
        </HeaderButton>
        <HeaderButton label="Close chat" onClick={onClose}>
          <X size={19} />
        </HeaderButton>
      </div>
    </header>
  )
}
