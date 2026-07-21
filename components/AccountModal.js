import { useState, useRef, useEffect } from 'react'

export default function AccountModal({ isOpen, onClose }) {
  const [tab, setTab] = useState('login')
  const [loginForm, setLoginForm] = useState({ email: '', password: '', remember: false })
  const [signupForm, setSignupForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [statusMessage, setStatusMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const emailInputRef = useRef(null)

  useEffect(() => {
    if (isOpen && emailInputRef.current) {
      emailInputRef.current.focus()
      setStatusMessage('')
    }

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      window.addEventListener('keydown', handleEscape)
      return () => window.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onClose])

  const handleLoginChange = (e) => {
    const { name, value, type, checked } = e.target
    setLoginForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSignupChange = (e) => {
    const { name, value } = e.target
    setSignupForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateLogin = () => {
    const newErrors = {}
    if (!loginForm.email) newErrors.email = 'Email is required'
    if (!loginForm.password) newErrors.password = 'Password is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validateSignup = () => {
    const newErrors = {}
    if (!signupForm.fullName) newErrors.fullName = 'Full name is required'
    if (!signupForm.email) newErrors.email = 'Email is required'
    if (!signupForm.password) newErrors.password = 'Password is required'
    if (signupForm.password !== signupForm.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleLoginSubmit = (e) => {
    e.preventDefault()
    if (!validateLogin()) return
    setSubmitting(true)
    setStatusMessage('')
    fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: loginForm.email,
        password: loginForm.password
      })
    })
      .then(async (response) => {
        const data = await response.json()
        if (!response.ok) {
          setStatusMessage(data.error || 'Login failed')
          return
        }
        setStatusMessage('Login successful')
        onClose()
        window.location.href = '/account'
      })
      .catch(() => {
        setStatusMessage('Network error while logging in')
      })
      .finally(() => setSubmitting(false))
  }

  const handleSignupSubmit = (e) => {
    e.preventDefault()
    if (!validateSignup()) return
    setSubmitting(true)
    setStatusMessage('')
    fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: signupForm.fullName,
        email: signupForm.email,
        password: signupForm.password
      })
    })
      .then(async (response) => {
        const data = await response.json()
        if (!response.ok) {
          setStatusMessage(data.error || 'Sign up failed')
          return
        }
        setStatusMessage('Account created')
        onClose()
        window.location.href = '/account'
      })
      .catch(() => {
        setStatusMessage('Network error while signing up')
      })
      .finally(() => setSubmitting(false))
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        backgroundColor: 'rgba(0, 0, 0, 0.4)'
      }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md p-8 rounded-xl"
        style={{
          backgroundColor: 'rgba(60, 60, 60, 0.8)',
          backdropFilter: 'blur(15px)',
          WebkitBackdropFilter: 'blur(15px)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:opacity-60 transition text-2xl"
        >
          ✕
        </button>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-white border-opacity-20">
          <button
            onClick={() => { setTab('login'); setErrors({}); setStatusMessage('') }}
            className={`pb-3 px-2 text-lg transition ${
              tab === 'login'
                ? 'text-white border-b-2 border-white'
                : 'text-gray-400 hover:text-white'
            }`}
            style={{ fontFamily: 'Pirata One, cursive' }}
          >
            LOGIN
          </button>
          <button
            onClick={() => { setTab('signup'); setErrors({}); setStatusMessage('') }}
            className={`pb-3 px-2 text-lg transition ${
              tab === 'signup'
                ? 'text-white border-b-2 border-white'
                : 'text-gray-400 hover:text-white'
            }`}
            style={{ fontFamily: 'Pirata One, cursive' }}
          >
            SIGN UP
          </button>
        </div>

        {/* Login Form */}
        {tab === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-5">
            <div>
              <label className="block text-white mb-2 text-sm" style={{ fontFamily: 'Pirata One, cursive' }}>
                EMAIL
              </label>
              <input
                ref={emailInputRef}
                type="email"
                name="email"
                value={loginForm.email}
                onChange={handleLoginChange}
                className="w-full bg-white bg-opacity-10 border border-white border-opacity-30 text-white rounded px-4 py-3 outline-none focus:border-opacity-100 transition"
                style={{ fontFamily: 'Pirata One, cursive' }}
              />
              {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-white mb-2 text-sm" style={{ fontFamily: 'Pirata One, cursive' }}>
                PASSWORD
              </label>
              <input
                type="password"
                name="password"
                value={loginForm.password}
                onChange={handleLoginChange}
                className="w-full bg-white bg-opacity-10 border border-white border-opacity-30 text-white rounded px-4 py-3 outline-none focus:border-opacity-100 transition"
                style={{ fontFamily: 'Pirata One, cursive' }}
              />
              {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password}</p>}
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-white text-sm cursor-pointer" style={{ fontFamily: 'Pirata One, cursive' }}>
                <input
                  type="checkbox"
                  name="remember"
                  checked={loginForm.remember}
                  onChange={handleLoginChange}
                  className="w-4 h-4"
                />
                REMEMBER ME
              </label>
              <a href="#" className="text-red-400 text-sm hover:opacity-80 transition" style={{ fontFamily: 'Pirata One, cursive' }}>
                FORGOT PASSWORD?
              </a>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-white text-black font-semibold py-3 rounded hover:opacity-90 transition text-lg"
              style={{ fontFamily: 'Pirata One, cursive' }}
            >
              {submitting ? 'PROCESSING...' : 'LOGIN'}
            </button>
            {statusMessage && <p className="text-sm text-red-300">{statusMessage}</p>}
          </form>
        )}

        {/* Signup Form */}
        {tab === 'signup' && (
          <form onSubmit={handleSignupSubmit} className="space-y-5">
            <div>
              <label className="block text-white mb-2 text-sm" style={{ fontFamily: 'Pirata One, cursive' }}>
                FULL NAME
              </label>
              <input
                type="text"
                name="fullName"
                value={signupForm.fullName}
                onChange={handleSignupChange}
                className="w-full bg-white bg-opacity-10 border border-white border-opacity-30 text-white rounded px-4 py-3 outline-none focus:border-opacity-100 transition"
                style={{ fontFamily: 'Pirata One, cursive' }}
              />
              {errors.fullName && <p className="text-red-400 text-sm mt-1">{errors.fullName}</p>}
            </div>

            <div>
              <label className="block text-white mb-2 text-sm" style={{ fontFamily: 'Pirata One, cursive' }}>
                EMAIL
              </label>
              <input
                type="email"
                name="email"
                value={signupForm.email}
                onChange={handleSignupChange}
                className="w-full bg-white bg-opacity-10 border border-white border-opacity-30 text-white rounded px-4 py-3 outline-none focus:border-opacity-100 transition"
                style={{ fontFamily: 'Pirata One, cursive' }}
              />
              {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-white mb-2 text-sm" style={{ fontFamily: 'Pirata One, cursive' }}>
                PASSWORD
              </label>
              <input
                type="password"
                name="password"
                value={signupForm.password}
                onChange={handleSignupChange}
                className="w-full bg-white bg-opacity-10 border border-white border-opacity-30 text-white rounded px-4 py-3 outline-none focus:border-opacity-100 transition"
                style={{ fontFamily: 'Pirata One, cursive' }}
              />
              {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password}</p>}
            </div>

            <div>
              <label className="block text-white mb-2 text-sm" style={{ fontFamily: 'Pirata One, cursive' }}>
                CONFIRM PASSWORD
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={signupForm.confirmPassword}
                onChange={handleSignupChange}
                className="w-full bg-white bg-opacity-10 border border-white border-opacity-30 text-white rounded px-4 py-3 outline-none focus:border-opacity-100 transition"
                style={{ fontFamily: 'Pirata One, cursive' }}
              />
              {errors.confirmPassword && <p className="text-red-400 text-sm mt-1">{errors.confirmPassword}</p>}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-white text-black font-semibold py-3 rounded hover:opacity-90 transition text-lg"
              style={{ fontFamily: 'Pirata One, cursive' }}
            >
              {submitting ? 'PROCESSING...' : 'SIGN UP'}
            </button>
            {statusMessage && <p className="text-sm text-red-300">{statusMessage}</p>}
          </form>
        )}
      </div>
    </div>
  )
}
