import { useState } from 'react'
import Header from './components/Header.jsx'
import ChatBox from './components/ChatBox.jsx'
import MessageInput from './components/MessageInput.jsx'
import './App.css'

function getCurrentTime() {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date())
}

function formatTimeFromNow(minuteOffset) {
  const date = new Date()
  date.setMinutes(date.getMinutes() + minuteOffset)

  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(date)
}

function createInitialMessages() {
  return [
    {
      sender: 'ai',
      text: "Hello! I'm your AI assistant.",
      timestamp: formatTimeFromNow(-2),
    },
    {
      sender: 'user',
      text: 'Can you explain React?',
      timestamp: formatTimeFromNow(-1),
    },
    {
      sender: 'ai',
      text: 'Sure! React is a JavaScript library used to build user interfaces.',
      timestamp: getCurrentTime(),
    },
  ]
}

function App() {
  const [messages, setMessages] = useState(createInitialMessages)
  const [messageText, setMessageText] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const backendUrl = import.meta.env.VITE_BACKEND_URL ?? 'http://127.0.0.1:8000'

  async function handleSubmit(event) {
    event.preventDefault()

    const trimmedMessage = messageText.trim()

    if (!trimmedMessage || isLoading) {
      return
    }

    const userMessage = {
      sender: 'user',
      text: trimmedMessage,
      timestamp: getCurrentTime(),
    }

    setMessages((currentMessages) => [...currentMessages, userMessage])
    setMessageText('')
    setIsLoading(true)

    try {
      const response = await fetch(`${backendUrl}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: trimmedMessage,
        }),
      })

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      const data = await response.json()
      const replyText = data.reply ?? data.response ?? 'No response received.'

      setMessages((currentMessages) => [
        ...currentMessages,
        {
          sender: 'ai',
          text: replyText,
          timestamp: getCurrentTime(),
        },
      ])
    } catch {
      setMessages((currentMessages) => [
        ...currentMessages,
        {
          sender: 'ai',
          text: 'Unable to reach the backend server right now.',
          timestamp: getCurrentTime(),
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="app-shell">
      <Header />

      <main className="chat-layout">
        <ChatBox messages={messages} isLoading={isLoading} />

        <section className="composer-panel" aria-label="Message composer">
          <MessageInput
            value={messageText}
            onChange={(event) => setMessageText(event.target.value)}
            onSubmit={handleSubmit}
            disabled={!messageText.trim() || isLoading}
          />
        </section>
      </main>
    </div>
  )
}

export default App