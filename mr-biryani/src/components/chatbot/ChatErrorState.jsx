import { AlertCircle, RotateCcw } from 'lucide-react'

export default function ChatErrorState({ message, onRetry, disabled }) {
  return (
    <div className="chatbot-error" role="alert">
      <div className="flex items-start gap-2">
        <AlertCircle aria-hidden="true" className="mt-0.5 shrink-0" size={16} />
        <p>{message}</p>
      </div>
      <button
        type="button"
        onClick={onRetry}
        disabled={disabled}
        className="chatbot-retry-button"
      >
        <RotateCcw aria-hidden="true" size={14} />
        Retry response
      </button>
    </div>
  )
}
