import { useEffect, useMemo, useState } from 'react'
import ChatBubble from '../components/ChatBubble'
import ChatInput from '../components/ChatInput'
import TypingIndicator from '../components/TypingIndicator'
import { getChatHistory, sendChatMessage } from '../services/api'

function ChatPage() {
  const [messages, setMessages] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadHistory() {
      try {
        const history = await getChatHistory()
        const mapped = history.flatMap((entry) => [
          { role: 'user', content: entry.userMessage },
          { role: 'assistant', content: entry.aiResponse },
        ])
        setMessages(mapped)
      } catch (err) {
        setError(err.response?.data?.error || 'Unable to load chat history.')
      }
    }

    loadHistory()
  }, [])

  const hasMessages = useMemo(() => messages.length > 0, [messages])

  const handleSend = async (message) => {
    setError('')
    setIsLoading(true)
    setMessages((prev) => [...prev, { role: 'user', content: message }])

    try {
      const data = await sendChatMessage(message)
      setMessages((prev) => [...prev, { role: 'assistant', content: data.response }])
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to get response from the AI clone.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="grid gap-4">
      <div className="rounded-2xl border border-amber-100 bg-white/80 p-4 shadow-glow backdrop-blur-sm sm:p-6">
        <h2 className="font-display text-xl font-semibold">Chat</h2>
        <p className="mt-1 text-sm text-slate-600">Connected to local Ollama model gemma:2b with memory-aware prompting.</p>
      </div>

      <div className="h-[60vh] overflow-y-auto rounded-2xl border border-amber-100 bg-white/80 p-4 shadow-glow backdrop-blur-sm sm:p-6">
        {!hasMessages && (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-slate-500">
            Start a conversation and your digital clone will respond in your style.
          </div>
        )}

        <div className="space-y-3">
          {messages.map((message, index) => (
            <ChatBubble key={`${message.role}-${index}`} role={message.role} content={message.content} />
          ))}
          {isLoading && <TypingIndicator />}
        </div>
      </div>

      {error && <p className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">{error}</p>}

      <div className="rounded-2xl border border-amber-100 bg-white/80 p-4 shadow-glow backdrop-blur-sm">
        <ChatInput onSend={handleSend} isLoading={isLoading} />
      </div>
    </section>
  )
}

export default ChatPage
