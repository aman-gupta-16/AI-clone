import { useState } from 'react'

function ChatInput({ onSend, isLoading }) {
  const [value, setValue] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    const trimmed = value.trim()
    if (!trimmed || isLoading) return
    await onSend(trimmed)
    setValue('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Ask your digital clone..."
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none ring-orange-200 transition focus:ring-2 sm:text-base"
      />
      <button
        type="submit"
        disabled={isLoading}
        className="rounded-xl bg-orange-400 px-5 py-3 font-medium text-slate-900 transition hover:bg-orange-300 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Send
      </button>
    </form>
  )
}

export default ChatInput
