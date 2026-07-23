import { useEffect, useRef } from 'react'
import Message from './Message.jsx'
import Loading from './Loading.jsx'

// Scrollable conversation area that keeps the latest message visible.
function ChatBox({ messages, isLoading }) {
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, isLoading])

  return (
    <section className="chat-box" aria-label="Conversation">
      <div className="chat-box__messages">
        {messages.map((message, index) => (
          <Message
            key={`${message.sender}-${index}-${message.timestamp}`}
            sender={message.sender}
            text={message.text}
            timestamp={message.timestamp}
          />
        ))}

        {isLoading ? <Loading /> : null}
        <div ref={endRef} />
      </div>
    </section>
  )
}

export default ChatBox