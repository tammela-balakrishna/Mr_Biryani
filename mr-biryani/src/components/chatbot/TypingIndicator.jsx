export default function TypingIndicator() {
  return (
    <div className="chatbot-typing" role="status" aria-label="Assistant is typing">
      <span className="sr-only">Assistant is typing</span>
      <span aria-hidden="true" />
      <span aria-hidden="true" />
      <span aria-hidden="true" />
    </div>
  )
}
