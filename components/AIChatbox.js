import { useEffect, useState } from 'react'

export default function AIChatbox() {
  const [open, setOpen] = useState(false)
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    if (!open) return
    if (messages.length > 0) return
    setMessages([
      {
        role: 'assistant',
        content: "Xin chào, mình là Fanq - AI Stylish của FANG. Mình có thể gợi ý outfit theo vibe, màu sắc, hoặc dịp bạn cần."
      }
    ])
  }, [open, messages.length])

  const sendMessage = async (e) => {
    e.preventDefault()
    if (!prompt.trim()) return
    const userMessage = prompt.trim()
    setError('')
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }])
    setPrompt('')
    setLoading(true)
    try {
      const response = await fetch('/api/ai/stylist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: userMessage,
          gender: 'all',
          messages: messages.slice(-8)
        })
      })
      const data = await response.json()
      if (!response.ok) {
        setMessages((prev) => [...prev, { role: 'assistant', content: data.error || 'Fanq đang bận, thử lại giúp mình.' }])
        return
      }
      let text = 'Fanq đã phân tích xong.'
      if (data.mode === 'ai') {
        text = data.result?.answer || 'Fanq đã phân tích xong.'
        if (data.result?.nextQuestion) {
          text = `${text}\n${data.result.nextQuestion}`
        }
      }
      if (data.mode === 'local-fallback') {
        text = `${data.message}\nGợi ý nhanh: ${(data.suggestions || []).map((item) => item.name).join(', ')}`
      }
      setMessages((prev) => [...prev, { role: 'assistant', content: text }])
    } catch (e) {
      setError('Fanq tạm thời chưa phản hồi được. Bạn thử lại sau vài giây.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="fixed bottom-4 right-3 md:bottom-6 md:right-6 z-[9998] min-h-11 bg-black text-white px-3 md:px-4 py-3 text-xs tracking-[0.16em] md:tracking-[0.2em] hover:opacity-90"
      >
        {open ? 'CLOSE FANQ' : 'ASK FANQ'}
      </button>
      {open && (
        <div className="fixed bottom-16 left-3 right-3 md:left-auto md:right-6 z-[9998] w-auto md:w-[360px] md:max-w-[calc(100vw-24px)] max-h-[calc(100dvh-96px)] border border-black/20 bg-white shadow-2xl">
          <div className="px-4 py-3 border-b border-black/10 text-xs tracking-[0.22em] bg-black text-white">FANQ AI STYLISH</div>
          <div className="h-72 overflow-auto px-3 py-3 space-y-2 bg-[#f3f4f6]">
            {messages.map((message, idx) => (
              <div
                key={`${message.role}-${idx}`}
                className={`text-xs leading-relaxed px-3 py-2 ${message.role === 'user' ? 'bg-black text-white ml-8' : 'bg-white text-black mr-8 border border-black/10'}`}
              >
                {message.content}
              </div>
            ))}
            {loading && <div className="text-xs text-black/60">Fanq đang chọn outfit...</div>}
            {error && <div className="text-xs text-red-600">{error}</div>}
          </div>
          <form onSubmit={sendMessage} className="p-3 border-t border-black/10 flex gap-2">
            <input
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Mô tả phong cách bạn muốn..."
              className="flex-1 border border-black/20 px-3 py-2 text-xs outline-none bg-white text-black placeholder-black/50"
            />
            <button type="submit" className="bg-black text-white px-3 text-xs">SEND</button>
          </form>
        </div>
      )}
    </>
  )
}
