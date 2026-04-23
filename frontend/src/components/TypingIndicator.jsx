function TypingIndicator() {
  return (
    <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm border border-amber-100 bg-white px-4 py-3 shadow-sm">
      <span className="h-2 w-2 animate-bounce rounded-full bg-orange-400 [animation-delay:-0.3s]" />
      <span className="h-2 w-2 animate-bounce rounded-full bg-orange-400 [animation-delay:-0.15s]" />
      <span className="h-2 w-2 animate-bounce rounded-full bg-orange-400" />
      <span className="ml-1 text-sm text-slate-500">Thinking...</span>
    </div>
  )
}

export default TypingIndicator
