import Head from 'next/head'
import { useEffect, useState } from 'react'

function currency(cents) {
  return `$ ${(cents / 100).toFixed(2)}`
}

export default function AdminPage() {
  const [stats, setStats] = useState(null)
  const [orders, setOrders] = useState([])
  const [inventory, setInventory] = useState([])
  const [customers, setCustomers] = useState([])
  const [coupons, setCoupons] = useState([])
  const [analytics, setAnalytics] = useState({ monthlyRevenue: [], topProducts: [], topCustomers: [] })
  const [error, setError] = useState('')
  const [inventoryForm, setInventoryForm] = useState({ productId: '', quantity: 0 })
  const [couponForm, setCouponForm] = useState({ code: '', type: 'PERCENT', value: 10 })

  const loadData = async () => {
    setError('')
    const responses = await Promise.all([
      fetch('/api/admin/stats'),
      fetch('/api/admin/orders'),
      fetch('/api/inventory'),
      fetch('/api/admin/customers'),
      fetch('/api/admin/coupons'),
      fetch('/api/admin/analytics')
    ])
    const payloads = await Promise.all(responses.map((res) => res.json()))
    const unauthorized = responses.find((res) => res.status === 401 || res.status === 403)
    if (unauthorized) {
      setError('Bạn cần đăng nhập tài khoản ADMIN để truy cập trang này.')
      return
    }
    setStats(payloads[0])
    setOrders(payloads[1].orders || [])
    setInventory(payloads[2].inventory || [])
    setCustomers(payloads[3].customers || [])
    setCoupons(payloads[4].coupons || [])
    setAnalytics(payloads[5] || { monthlyRevenue: [], topProducts: [], topCustomers: [] })
  }

  useEffect(() => {
    loadData()
  }, [])

  const updateOrderStatus = async (orderId, status) => {
    const res = await fetch('/api/admin/orders', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId, status })
    })
    if (!res.ok) {
      const data = await res.json()
      setError(data.error || 'Không thể cập nhật trạng thái đơn')
      return
    }
    loadData()
  }

  const updateInventory = async (e) => {
    e.preventDefault()
    const res = await fetch('/api/inventory/update', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        productId: inventoryForm.productId,
        quantity: Number.parseInt(String(inventoryForm.quantity), 10)
      })
    })
    if (!res.ok) {
      const data = await res.json()
      setError(data.error || 'Không thể cập nhật kho')
      return
    }
    setInventoryForm({ productId: '', quantity: 0 })
    loadData()
  }

  const createCoupon = async (e) => {
    e.preventDefault()
    const res = await fetch('/api/admin/coupons', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        code: couponForm.code,
        type: couponForm.type,
        value: Number.parseInt(String(couponForm.value), 10)
      })
    })
    if (!res.ok) {
      const data = await res.json()
      setError(data.error || 'Không thể tạo coupon')
      return
    }
    setCouponForm({ code: '', type: 'PERCENT', value: 10 })
    loadData()
  }

  return (
    <>
      <Head>
        <title>Admin Dashboard - FANG</title>
      </Head>
      <div className="min-h-screen bg-white text-black pt-24 px-6 md:px-8 pb-20">
        <div className="max-w-7xl mx-auto space-y-8">
          <h1 className="text-lg tracking-[0.24em]">ADMIN DASHBOARD</h1>
          {error && <p className="text-sm text-red-600">{error}</p>}

          {stats && (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <Card label="Revenue" value={currency(stats.revenueInCents)} />
              <Card label="Orders" value={String(stats.orderCount)} />
              <Card label="Customers" value={String(stats.customers)} />
              <Card label="Out of Stock" value={String(stats.outOfStockCount)} />
              <Card label="Low Stock" value={String(stats.lowStockCount)} />
            </div>
          )}

          <section className="border border-black/10 p-4 space-y-3">
            <h2 className="text-xs tracking-[0.2em]">ORDER MANAGEMENT</h2>
            <div className="space-y-2">
              {orders.slice(0, 12).map((order) => (
                <div key={order.id} className="border border-black/10 p-3 flex flex-wrap gap-3 items-center justify-between">
                  <div>
                    <p className="text-xs tracking-[0.1em]">#{order.id}</p>
                    <p className="text-sm">{order.user.fullName} - {currency(order.totalInCents)}</p>
                  </div>
                  <select
                    className="border border-black/30 px-2 py-1 text-sm"
                    value={order.status}
                    onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                  >
                    {['PENDING', 'PAID', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'].map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-black/10 p-4 space-y-3">
              <h2 className="text-xs tracking-[0.2em]">INVENTORY TRACKING</h2>
              <form className="space-y-2" onSubmit={updateInventory}>
                <input
                  className="w-full border border-black/30 px-3 py-2 text-sm"
                  placeholder="Product ID"
                  value={inventoryForm.productId}
                  onChange={(e) => setInventoryForm((prev) => ({ ...prev, productId: e.target.value }))}
                  required
                />
                <input
                  type="number"
                  className="w-full border border-black/30 px-3 py-2 text-sm"
                  placeholder="Quantity"
                  value={inventoryForm.quantity}
                  onChange={(e) => setInventoryForm((prev) => ({ ...prev, quantity: e.target.value }))}
                  min={0}
                  required
                />
                <button className="bg-black text-white px-4 py-2 text-xs tracking-[0.2em]">UPDATE STOCK</button>
              </form>
              <div className="max-h-56 overflow-auto space-y-2">
                {inventory.slice(0, 20).map((item) => (
                  <div key={item.productId} className="text-xs border border-black/10 p-2">
                    {item.productName} - {item.quantity} ({item.isOutOfStock ? 'OUT' : item.isLowStock ? 'LOW' : 'OK'})
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-black/10 p-4 space-y-3">
              <h2 className="text-xs tracking-[0.2em]">COUPON MANAGEMENT</h2>
              <form className="space-y-2" onSubmit={createCoupon}>
                <input
                  className="w-full border border-black/30 px-3 py-2 text-sm"
                  placeholder="Code"
                  value={couponForm.code}
                  onChange={(e) => setCouponForm((prev) => ({ ...prev, code: e.target.value }))}
                  required
                />
                <select
                  className="w-full border border-black/30 px-3 py-2 text-sm"
                  value={couponForm.type}
                  onChange={(e) => setCouponForm((prev) => ({ ...prev, type: e.target.value }))}
                >
                  <option value="PERCENT">PERCENT</option>
                  <option value="FIXED">FIXED</option>
                </select>
                <input
                  type="number"
                  className="w-full border border-black/30 px-3 py-2 text-sm"
                  placeholder="Value"
                  value={couponForm.value}
                  onChange={(e) => setCouponForm((prev) => ({ ...prev, value: e.target.value }))}
                  required
                />
                <button className="bg-black text-white px-4 py-2 text-xs tracking-[0.2em]">CREATE COUPON</button>
              </form>
              <div className="max-h-56 overflow-auto space-y-2">
                {coupons.map((coupon) => (
                  <div key={coupon.id} className="text-xs border border-black/10 p-2">
                    {coupon.code} - {coupon.type} - {coupon.value} - Used {coupon.usedCount}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="border border-black/10 p-4 space-y-2">
            <h2 className="text-xs tracking-[0.2em]">CUSTOMER MANAGEMENT</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {customers.slice(0, 10).map((customer) => (
                <div key={customer.id} className="border border-black/10 p-3 text-xs">
                  <p className="font-medium">{customer.fullName}</p>
                  <p>{customer.email}</p>
                  <p>Orders: {customer.ordersCount}</p>
                  <p>LTV: {currency(customer.lifetimeValueInCents)}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="border border-black/10 p-4 space-y-3 lg:col-span-2">
              <h2 className="text-xs tracking-[0.2em]">REVENUE TREND (MONTHLY)</h2>
              <div className="space-y-2">
                {analytics.monthlyRevenue.map((item) => (
                  <div key={item.month} className="flex items-center gap-3 text-xs">
                    <span className="w-20">{item.month}</span>
                    <div className="flex-1 h-2 bg-black/10">
                      <div
                        className="h-2 bg-black"
                        style={{
                          width: `${Math.min(100, Math.round((item.revenueInCents / Math.max(...analytics.monthlyRevenue.map((entry) => entry.revenueInCents), 1)) * 100))}%`
                        }}
                      />
                    </div>
                    <span>{currency(item.revenueInCents)}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="border border-black/10 p-4 space-y-3">
              <h2 className="text-xs tracking-[0.2em]">TOP CUSTOMERS</h2>
              <div className="space-y-2 text-xs">
                {analytics.topCustomers.map((item) => (
                  <div key={item.userId} className="border border-black/10 p-2">
                    <p>{item.fullName}</p>
                    <p>{item.email}</p>
                    <p>Orders: {item.ordersCount}</p>
                    <p>Spend: {currency(item.spendInCents)}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="border border-black/10 p-4 space-y-3">
            <h2 className="text-xs tracking-[0.2em]">TOP PRODUCTS BY UNITS SOLD</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
              {analytics.topProducts.map((item) => (
                <div key={item.productId} className="border border-black/10 p-2">
                  <p>{item.name}</p>
                  <p>Units sold: {item.unitsSold}</p>
                  <p>Revenue: {currency(item.revenueInCents)}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  )
}

function Card({ label, value }) {
  return (
    <div className="border border-black/10 p-4">
      <p className="text-[10px] tracking-[0.18em] text-black/70">{label}</p>
      <p className="text-lg">{value}</p>
    </div>
  )
}
