// Animated typing indicator for future AI responses.
function Loading() {
  return (
    <div className="message message--ai">
      <div className="message__bubble message__bubble--typing" aria-live="polite">
        <span className="message__typing-label">AI is typing</span>
        <span className="typing-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </div>
    </div>
  )
}

export default Loading