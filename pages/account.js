import Head from 'next/head'
import { useEffect, useState } from 'react'

function price(cents) {
  return `$ ${(cents / 100).toFixed(2)}`
}

export default function AccountPage() {
  const [profile, setProfile] = useState(null)
  const [orders, setOrders] = useState([])
  const [form, setForm] = useState({ fullName: '', phone: '', address: '' })
  const [message, setMessage] = useState('')

  const load = async () => {
    const res = await fetch('/api/account/profile')
    const data = await res.json()
    if (!res.ok) {
      setMessage(data.error || 'Please login first.')
      return
    }
    setProfile(data.profile)
    setOrders(data.orders || [])
    setForm({
      fullName: data.profile.fullName || '',
      phone: data.profile.phone || '',
      address: data.profile.address || ''
    })
  }

  useEffect(() => {
    load()
  }, [])

  const save = async (e) => {
    e.preventDefault()
    setMessage('')
    const res = await fetch('/api/account/profile', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
    const data = await res.json()
    if (!res.ok) {
      setMessage(data.error || 'Cannot update profile')
      return
    }
    setProfile(data.profile)
    setMessage('Profile updated')
  }

  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    window.location.href = '/'
  }

  return (
    <>
      <Head>
        <title>My Account - FANG</title>
      </Head>
      <div className="min-h-screen bg-white text-black pt-24 px-6 md:px-8 pb-20">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex justify-between items-center">
            <h1 className="text-lg tracking-[0.24em]">MY ACCOUNT</h1>
            <button className="text-xs underline" onClick={logout}>LOG OUT</button>
          </div>
          {message && <p className="text-sm text-black/70">{message}</p>}

          {profile && (
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <form className="border border-black/10 p-4 space-y-3" onSubmit={save}>
                <h2 className="text-xs tracking-[0.2em]">PROFILE</h2>
                <input className="w-full border border-black/30 px-3 py-2 text-sm" value={form.fullName} onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))} />
                <input className="w-full border border-black/30 px-3 py-2 text-sm" value={profile.email} readOnly />
                <input className="w-full border border-black/30 px-3 py-2 text-sm" placeholder="Phone" value={form.phone} onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))} />
                <textarea className="w-full border border-black/30 px-3 py-2 text-sm min-h-[80px]" placeholder="Address" value={form.address} onChange={(e) => setForm((prev) => ({ ...prev, address: e.target.value }))} />
                <button className="bg-black text-white px-4 py-2 text-xs tracking-[0.2em]">SAVE</button>
              </form>
              <div className="border border-black/10 p-4">
                <h2 className="text-xs tracking-[0.2em] mb-3">ACCOUNT SUMMARY</h2>
                <p className="text-sm">Orders: {orders.length}</p>
                <p className="text-sm">Total spent: {price(orders.reduce((sum, order) => sum + order.totalInCents, 0))}</p>
              </div>
            </section>
          )}

          <section className="border border-black/10 p-4 space-y-3">
            <h2 className="text-xs tracking-[0.2em]">ORDER HISTORY</h2>
            <div className="space-y-2">
              {orders.map((order) => (
                <a key={order.id} href={`/order/${order.id}`} className="block border border-black/10 p-3 hover:bg-black hover:text-white transition">
                  <p className="text-xs">#{order.id}</p>
                  <p className="text-sm">{order.status} - {price(order.totalInCents)}</p>
                </a>
              ))}
              {orders.length === 0 && <p className="text-sm text-black/60">No orders yet.</p>}
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
