import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

// Reusable message bubble for both AI and user messages.
function Message({ sender, text, timestamp }) {
  return (
    <article className={`message message--${sender}`}>
      <div className="message__bubble">
        <div className="message__content">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{text}</ReactMarkdown>
        </div>
        {timestamp ? <span className="message__time">{timestamp}</span> : null}
      </div>
    </article>
  )
}

export default Message