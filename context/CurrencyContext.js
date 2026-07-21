import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CurrencyContext = createContext(null)

const DEFAULT_RATES = {
  USD: 1,
  VND: 26000,
  EUR: 0.92
}

const CURRENCY_META = {
  USD: { locale: 'en-US', code: 'USD', minimumFractionDigits: 0, label: 'UNITED STATES (USD $)' },
  VND: { locale: 'vi-VN', code: 'VND', minimumFractionDigits: 0, label: 'VIETNAM (VND ₫)' },
  EUR: { locale: 'de-DE', code: 'EUR', minimumFractionDigits: 0, label: 'EUROPE (EUR €)' }
}

export function parseUsdPrice(priceText) {
  const normalized = String(priceText || '')
    .replace(/[^0-9.,]/g, '')
    .replace(/,/g, '')
  const value = Number.parseFloat(normalized)
  return Number.isFinite(value) ? value : 0
}

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState('USD')
  const [rates, setRates] = useState(DEFAULT_RATES)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const stored = localStorage.getItem('fang-currency')
    if (stored && CURRENCY_META[stored]) {
      setCurrency(stored)
    }
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    localStorage.setItem('fang-currency', currency)
  }, [currency])

  useEffect(() => {
    let mounted = true

    const fetchRates = async () => {
      const response = await fetch('https://open.er-api.com/v6/latest/USD')
      if (!response.ok) {
        throw new Error(`Failed to fetch exchange rates: ${response.status}`)
      }
      const data = await response.json()
      if (!mounted || data?.result !== 'success' || !data?.rates) return
      setRates((prev) => ({
        ...prev,
        USD: 1,
        VND: data.rates.VND || prev.VND,
        EUR: data.rates.EUR || prev.EUR
      }))
    }

    fetchRates().catch((error) => {
      console.error('Unable to load realtime exchange rates.', error)
    })
    const timer = setInterval(() => {
      fetchRates().catch((error) => {
        console.error('Unable to refresh exchange rates.', error)
      })
    }, 10 * 60 * 1000)

    return () => {
      mounted = false
      clearInterval(timer)
    }
  }, [])

  const formatPriceFromUSD = (usdAmount) => {
    const meta = CURRENCY_META[currency] || CURRENCY_META.USD
    const rate = rates[currency] || 1
    const converted = Number(usdAmount || 0) * rate
    return new Intl.NumberFormat(meta.locale, {
      style: 'currency',
      currency: meta.code,
      minimumFractionDigits: meta.minimumFractionDigits,
      maximumFractionDigits: meta.minimumFractionDigits
    }).format(converted)
  }

  const formatPriceFromString = (priceText) => {
    return formatPriceFromUSD(parseUsdPrice(priceText))
  }

  const value = useMemo(() => ({
    currency,
    setCurrency,
    currencyOptions: CURRENCY_META,
    rates,
    formatPriceFromUSD,
    formatPriceFromString
  }), [currency, rates])

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  const context = useContext(CurrencyContext)
  if (!context) {
    throw new Error('useCurrency must be used within CurrencyProvider')
  }
  return context
}
