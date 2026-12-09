export default function SourceReferences({ citations }) {
  if (!citations?.length) return null

  return (
    <div className="chatbot-related-pages">
      <span className="chatbot-related-pages-title">Sources</span>
      <div className="flex flex-wrap gap-2">
        {citations.map((citation) => (
          <span
            key={`${citation.sourceId}-${citation.chunkId}`}
            className="chatbot-citation"
          >
            {citation.title}
          </span>
        ))}
      </div>
    </div>
  )
}
