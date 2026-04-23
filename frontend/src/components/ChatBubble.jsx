function ChatBubble({ role, content }) {
  const isUser = role === 'user'

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm sm:text-base ${
          isUser
            ? 'rounded-br-sm bg-slate-900 text-slate-50'
            : 'rounded-bl-sm border border-amber-100 bg-white text-slate-800'
        }`}
      >
        {content}
      </div>
    </div>
  )
}

export default ChatBubble
