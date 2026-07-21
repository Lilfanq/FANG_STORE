import { useState } from 'react'
import { useCurrency } from '../context/CurrencyContext'

export default function Footer({ compact = false }) {
  const [email, setEmail] = useState('')
  const [showPrivacy, setShowPrivacy] = useState(false)
  const { currency, setCurrency, currencyOptions } = useCurrency()

  const handleSubscribe = (e) => {
    e.preventDefault()
    // TODO: Handle newsletter subscription
    setEmail('')
  }

  if (compact) {
    return (
      <footer className="bg-white border-t border-gray-300">
        <div className="px-6 md:px-8 py-8 md:py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
            <div>
              <p className="text-[14px] mb-2 text-black font-medium tracking-[0.08em]">Join the Conversation</p>
              <form onSubmit={handleSubscribe} className="max-w-xs flex items-center border-b border-black pb-1">
                <input
                  type="email"
                  placeholder="EMAIL ADDRESS"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-transparent text-[11px] text-black tracking-[0.18em] outline-none flex-1 placeholder-gray-500"
                  required
                />
                <button type="submit" className="ml-3 text-black hover:opacity-60 transition text-sm">→</button>
              </form>
            </div>
            <div className="flex flex-wrap md:justify-end gap-x-6 gap-y-2 text-[10px] tracking-[0.18em] text-black">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="bg-transparent outline-none cursor-pointer"
              >
                <option value="USD">{currencyOptions.USD.label}</option>
                <option value="VND">{currencyOptions.VND.label}</option>
                <option value="EUR">{currencyOptions.EUR.label}</option>
              </select>
              <a href="#" className="hover:opacity-60 transition">CONTACT</a>
              <a href="#" className="hover:opacity-60 transition">CLIENT SERVICES</a>
              <a href="#" className="hover:opacity-60 transition">LEGAL NOTICES</a>
              <a href="#" className="hover:opacity-60 transition">SUPPLY CHAINS ACT</a>
              <a href="#" className="hover:opacity-60 transition">SOCIAL</a>
              <button
                onClick={() => setShowPrivacy(!showPrivacy)}
                className="flex items-center gap-2 hover:opacity-60 transition"
              >
                DO NOT SELL MY PERSONAL INFORMATION
                <input
                  type="checkbox"
                  checked={showPrivacy}
                  onChange={() => setShowPrivacy(!showPrivacy)}
                  className="w-3.5 h-3.5 cursor-pointer"
                />
              </button>
            </div>
          </div>
        </div>
      </footer>
    )
  }

  return (
    <footer className="bg-gray-100 border-t border-gray-300" style={{ fontFamily: 'Pirata One, cursive' }}>
      <div className="px-6 md:px-12 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Left: Newsletter Signup */}
          <div className="w-full md:w-auto">
            <h3 className="text-xl font-light tracking-wider text-black mb-4" style={{ fontFamily: 'Pirata One, cursive' }}>JOIN THE CONVERSATION</h3>
            <form onSubmit={handleSubscribe} className="flex items-center border-b border-black pb-2">
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent text-lg outline-none flex-1 placeholder-gray-600"
                style={{ fontFamily: 'Pirata One, cursive' }}
                required
              />
              <button
                type="submit"
                className="ml-4 text-black hover:opacity-60 transition"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor">
                  <path d="M3 10h14M10 3l7 7-7 7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </form>
          </div>

          {/* Right: Links and Options */}
          <div className="flex flex-wrap justify-center md:justify-end gap-6 text-lg font-light tracking-wide text-black" style={{ fontFamily: 'Pirata One, cursive' }}>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="bg-transparent outline-none hover:text-red-500 transition cursor-pointer text-lg"
              style={{ fontFamily: 'Pirata One, cursive' }}
            >
              <option value="USD">{currencyOptions.USD.label}</option>
              <option value="VND">{currencyOptions.VND.label}</option>
              <option value="EUR">{currencyOptions.EUR.label}</option>
            </select>

            <a href="#" className="hover:text-red-500 transition">CONTACT</a>
            <a href="#" className="hover:text-red-500 transition">CLIENT SERVICES</a>
            <a href="#" className="hover:text-red-500 transition">LEGAL NOTICES</a>
            <a href="#" className="hover:text-red-500 transition">SUPPLY CHAINS ACT</a>
            <a href="#" className="hover:text-red-500 transition">SOCIAL</a>

            {/* Toggle Privacy */}
            <button
              onClick={() => setShowPrivacy(!showPrivacy)}
              className="flex items-center gap-2 hover:text-red-500 transition"
            >
              DO NOT SELL MY PERSONAL INFORMATION
              <input
                type="checkbox"
                checked={showPrivacy}
                onChange={() => setShowPrivacy(!showPrivacy)}
                className="w-4 h-4 cursor-pointer"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Border */}
      <div className="h-1 bg-gradient-to-r from-gray-300 via-gray-400 to-gray-300"></div>
    </footer>
  )
}
