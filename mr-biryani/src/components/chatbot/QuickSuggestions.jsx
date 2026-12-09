import { ArrowUpRight } from 'lucide-react'
import { QUICK_SUGGESTIONS } from './suggestions'

export default function QuickSuggestions({ onSelect, disabled }) {
  return (
    <section className="chatbot-suggestions" aria-label="Suggested questions">
      <h3 className="chatbot-suggestions-title">How can I help?</h3>
      <div className="chatbot-suggestions-grid">
        {QUICK_SUGGESTIONS.map((suggestion) => (
          <button
            key={suggestion.label}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(suggestion.prompt)}
            className="chatbot-suggestion"
          >
            <span>{suggestion.label}</span>
            <ArrowUpRight aria-hidden="true" size={15} />
          </button>
        ))}
      </div>
    </section>
  )
}
