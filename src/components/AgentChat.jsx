import { useState } from 'react'

export function AgentChat({ open, onClose }) {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      from: 'agent',
      text: 'Hi! I am your RealEstateApp assistant. Tell me your budget, city, and what kind of home you have in mind.',
    },
  ])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)

  if (!open) return null

  const handleSubmit = async (event) => {
    event.preventDefault()
    const trimmed = input.trim()
    if (!trimmed || sending) return

    const userMessage = {
      id: Date.now().toString(),
      from: 'user',
      text: trimmed,
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setSending(true)

    try {
      const response = await fetch('http://localhost:5000/api/agent-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed }),
      })

      const data = await response.json()
      const replyText =
        data?.reply ||
        'Sorry, I could not answer that just now. Please try again.'

      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now().toString()}-agent`,
          from: 'agent',
          text: replyText,
        },
      ])
    } catch (error) {
      console.error('Agent chat failed', error)
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now().toString()}-error`,
          from: 'agent',
          text: 'Something went wrong while talking to the agent. Please try again in a moment.',
        },
      ])
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-end bg-black/20 sm:items-center sm:justify-center">
      <div className="relative m-4 flex h-[420px] w-full max-w-sm flex-col overflow-hidden rounded-3xl bg-white shadow-xl">
        <header className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 overflow-hidden rounded-full border border-emerald-300">
              <img
                src="https://images.pexels.com/photos/3760852/pexels-photo-3760852.jpeg?auto=compress&cs=tinysrgb&w=200"
                alt="Agent"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="text-xs">
              <p className="font-semibold text-slate-900">Talk to an agent</p>
              <p className="text-[11px] text-emerald-600">
                Powered by AI · 24/7
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-200 px-2 py-1 text-xs text-slate-500 hover:bg-slate-50"
          >
            Close
          </button>
        </header>

        <div className="flex-1 space-y-2 overflow-y-auto bg-slate-50 px-3 py-3 text-xs">
          {messages.map((message) => (
            <div
              key={message.id}
              className={
                message.from === 'user'
                  ? 'flex justify-end'
                  : 'flex justify-start'
              }
            >
              <div
                className={
                  message.from === 'user'
                    ? 'max-w-[80%] rounded-2xl bg-slate-900 px-3 py-2 text-[11px] text-white'
                    : 'max-w-[80%] rounded-2xl bg-white px-3 py-2 text-[11px] text-slate-800 shadow-sm'
                }
              >
                {message.text}
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="border-t border-slate-200 bg-white px-3 py-2"
        >
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about budget, locations, property types..."
              className="flex-1 rounded-2xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
            <button
              type="submit"
              disabled={sending}
              className="rounded-2xl bg-slate-900 px-3 py-2 text-[11px] font-semibold text-white shadow-sm hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-600"
            >
              {sending ? 'Sending...' : 'Send'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

