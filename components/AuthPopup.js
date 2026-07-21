import { useEffect, useState } from 'react'

const POPUP_KEY = 'fang_login_popup_seen'

export default function AuthPopup() {
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ fullName: '', email: '', password: '' })
  const [message, setMessage] = useState('')

  useEffect(() => {
    const timer = setTimeout(async () => {
      const seen = localStorage.getItem(POPUP_KEY)
      if (seen) return

      const meRes = await fetch('/api/auth/me')
      if (meRes.ok) return

      setOpen(true)
      localStorage.setItem(POPUP_KEY, '1')
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const submit = async (e) => {
    e.preventDefault()
    setMessage('')
    const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register'
    const payload = mode === 'login'
      ? { email: form.email, password: form.password }
      : { fullName: form.fullName, email: form.email, password: form.password }

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    const data = await res.json()
    if (!res.ok) {
      setMessage(data.error || 'Authentication failed')
      return
    }
    setOpen(false)
    window.location.href = '/account'
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[9999] bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white text-black w-full max-w-md p-6 border border-black">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm tracking-[0.24em]">{mode === 'login' ? 'LOGIN' : 'REGISTER'}</h2>
          <button
            className="text-xs tracking-[0.2em] hover:opacity-60"
            onClick={() => setOpen(false)}
          >
            CLOSE
          </button>
        </div>
        <form className="space-y-3" onSubmit={submit}>
          {mode === 'register' && (
            <input
              className="w-full border border-black/30 px-3 py-2 text-sm"
              placeholder="Full name"
              value={form.fullName}
              onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
              required
            />
          )}
          <input
            type="email"
            className="w-full border border-black/30 px-3 py-2 text-sm"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            required
          />
          <input
            type="password"
            className="w-full border border-black/30 px-3 py-2 text-sm"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
            required
          />
          {message && <p className="text-xs text-red-600">{message}</p>}
          <button
            type="submit"
            className="w-full bg-black text-white py-2 text-xs tracking-[0.2em] hover:opacity-90"
          >
            {mode === 'login' ? 'LOGIN' : 'CREATE ACCOUNT'}
          </button>
        </form>
        <button
          className="mt-4 text-xs tracking-[0.2em] underline"
          onClick={() => setMode((prev) => (prev === 'login' ? 'register' : 'login'))}
        >
          {mode === 'login' ? 'Need an account? Register' : 'Already have account? Login'}
        </button>
      </div>
    </div>
  )
}
