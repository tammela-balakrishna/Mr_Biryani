import { Check, Copy, ThumbsDown, ThumbsUp } from 'lucide-react'

export default function FeedbackActions({
  feedback,
  copied,
  disabled,
  onFeedback,
  onCopy,
}) {
  return (
    <div className="chatbot-feedback" aria-label="Response actions">
      <button
        type="button"
        onClick={onCopy}
        aria-label={copied ? 'Message copied' : 'Copy message'}
        title={copied ? 'Copied' : 'Copy message'}
        className="chatbot-feedback-button"
      >
        {copied ? <Check size={14} /> : <Copy size={14} />}
      </button>
      <button
        type="button"
        onClick={() => onFeedback('like')}
        aria-label="Like response"
        aria-pressed={feedback === 'like'}
        title="Like response"
        disabled={disabled}
        className="chatbot-feedback-button"
      >
        <ThumbsUp size={14} />
      </button>
      <button
        type="button"
        onClick={() => onFeedback('dislike')}
        aria-label="Dislike response"
        aria-pressed={feedback === 'dislike'}
        title="Dislike response"
        disabled={disabled}
        className="chatbot-feedback-button"
      >
        <ThumbsDown size={14} />
      </button>
    </div>
  )
}
