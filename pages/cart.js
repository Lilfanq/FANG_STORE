import Head from 'next/head'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import Footer from '../components/Footer'
import { useCart } from '../context/CartContext'

const SHIPPING_IN_CENTS = 1000
const TAX_RATE = 0.08

function toCents(amount) {
  return Math.round(amount * 100)
}

function display(cents) {
  return `$ ${(cents / 100).toFixed(2)}`
}

export default function CartPage() {
  const { items, updateQty, removeItem, clear } = useCart()
  const [promoCode, setPromoCode] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('CARD')
  const [shipping, setShipping] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: ''
  })
  const [discountInCents, setDiscountInCents] = useState(0)
  const [couponError, setCouponError] = useState('')
  const [couponNote, setCouponNote] = useState('')
  const [checkoutMessage, setCheckoutMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const subtotalInCents = useMemo(() => {
    return items.reduce((sum, item) => sum + toCents(item.price) * (item.qty || 1), 0)
  }, [items])
  const taxInCents = Math.round(Math.max(0, subtotalInCents - discountInCents) * TAX_RATE)
  const totalInCents = Math.max(0, subtotalInCents - discountInCents) + SHIPPING_IN_CENTS + taxInCents

  const applyCoupon = async () => {
    setCouponError('')
    setCouponNote('')
    const res = await fetch('/api/coupons/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: promoCode, subtotalInCents })
    })
    const data = await res.json()
    if (!res.ok) {
      setDiscountInCents(0)
      setCouponError(data.error || 'Invalid coupon')
      return
    }
    setDiscountInCents(data.discountInCents)
    setCouponNote(data.note || '')
  }

  const checkout = async () => {
    setCheckoutMessage('')
    if (items.length === 0) {
      setCheckoutMessage('Cart is empty.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/orders/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((item) => ({ productId: item.id, quantity: item.qty || 1 })),
          paymentMethod,
          couponCode: promoCode || undefined,
          shipping
        })
      })
      const data = await res.json()
      if (!res.ok) {
        setCheckoutMessage(data.error || 'Checkout failed')
        return
      }
      if (data.paymentMethod === 'CARD' && data.stripeClientSecret) {
        setCheckoutMessage(`Order ${data.orderId} created. Complete card payment on Stripe integration.`)
      } else {
        setCheckoutMessage(`Order ${data.orderId} placed successfully.`)
      }
      if (data.emailWarning) {
        setCheckoutMessage((prev) => `${prev} Email warning: ${data.emailWarning}`)
      }
      clear()
      window.location.href = `/order/${data.orderId}`
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Head>
        <title>Cart - FANG</title>
      </Head>
      <div className="min-h-screen bg-white text-black pt-24 px-6 md:px-8 pb-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-lg tracking-[0.24em] mb-8">YOUR BAG</h1>
          {items.length === 0 ? (
            <div className="space-y-4">
              <p className="text-sm">Your bag is empty.</p>
              <Link href="/products" className="inline-block border border-black px-5 py-2 text-xs tracking-[0.2em]">
                CONTINUE SHOPPING
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="border border-black/10 p-4 flex gap-4">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover bg-[#f4f4f4]" />
                    <div className="flex-1">
                      <p className="text-xs tracking-[0.16em]">{item.name}</p>
                      <p className="text-xs text-black/70">SIZE: {item.size || '-'}</p>
                      <p className="text-xs text-black/70">COLOR: {item.color || '-'}</p>
                      <p className="text-xs">{display(toCents(item.price))}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQty(item.id, Math.max(1, (item.qty || 1) - 1))}>-</button>
                      <span className="text-sm w-6 text-center">{item.qty || 1}</span>
                      <button onClick={() => updateQty(item.id, (item.qty || 1) + 1)}>+</button>
                      <button className="text-xs underline ml-3" onClick={() => removeItem(item.id)}>REMOVE</button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border border-black/10 p-4 space-y-4 h-fit">
                <h2 className="text-xs tracking-[0.2em]">CHECKOUT</h2>
                <input
                  className="w-full border border-black/30 px-3 py-2 text-sm"
                  placeholder="Full name"
                  value={shipping.fullName}
                  onChange={(e) => setShipping((prev) => ({ ...prev, fullName: e.target.value }))}
                />
                <input
                  className="w-full border border-black/30 px-3 py-2 text-sm"
                  placeholder="Email"
                  value={shipping.email}
                  onChange={(e) => setShipping((prev) => ({ ...prev, email: e.target.value }))}
                />
                <input
                  className="w-full border border-black/30 px-3 py-2 text-sm"
                  placeholder="Phone"
                  value={shipping.phone}
                  onChange={(e) => setShipping((prev) => ({ ...prev, phone: e.target.value }))}
                />
                <textarea
                  className="w-full border border-black/30 px-3 py-2 text-sm min-h-[80px]"
                  placeholder="Shipping address"
                  value={shipping.address}
                  onChange={(e) => setShipping((prev) => ({ ...prev, address: e.target.value }))}
                />

                <div className="flex gap-2">
                  <input
                    className="flex-1 border border-black/30 px-3 py-2 text-sm"
                    placeholder="Coupon"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                  />
                  <button className="border border-black px-3 text-xs" onClick={applyCoupon}>APPLY</button>
                </div>
                {couponError && <p className="text-xs text-red-600">{couponError}</p>}
                {couponNote && <p className="text-xs text-black/70">{couponNote}</p>}

                <select
                  className="w-full border border-black/30 px-3 py-2 text-sm"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  <option value="CARD">CARD (Stripe)</option>
                  <option value="COD">CASH ON DELIVERY</option>
                  <option value="BANK_TRANSFER">BANK TRANSFER</option>
                </select>

                <div className="text-xs space-y-1 border-t border-black/10 pt-3">
                  <div className="flex justify-between"><span>Subtotal</span><span>{display(subtotalInCents)}</span></div>
                  <div className="flex justify-between"><span>Discount</span><span>-{display(discountInCents)}</span></div>
                  <div className="flex justify-between"><span>Shipping</span><span>{display(SHIPPING_IN_CENTS)}</span></div>
                  <div className="flex justify-between"><span>Tax</span><span>{display(taxInCents)}</span></div>
                  <div className="flex justify-between font-semibold pt-2 border-t border-black/10">
                    <span>Total</span>
                    <span>{display(totalInCents)}</span>
                  </div>
                </div>
                <button
                  disabled={loading}
                  className="w-full bg-black text-white py-3 text-xs tracking-[0.2em] disabled:opacity-50"
                  onClick={checkout}
                >
                  {loading ? 'PROCESSING...' : 'PLACE ORDER'}
                </button>
                {checkoutMessage && <p className="text-xs text-black/80">{checkoutMessage}</p>}
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  )
}
