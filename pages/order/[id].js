import Head from 'next/head'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'

function money(cents) {
  return `$ ${(cents / 100).toFixed(2)}`
}

export function getStaticPaths() {
  return {
    paths: [],
    fallback: false
  }
}

export function getStaticProps() {
  return { props: {} }
}

export default function OrderDetailPage() {
  const router = useRouter()
  const { id } = router.query
  const [order, setOrder] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!id) return
    fetch(`/api/orders/${id}`)
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (!ok) {
          setError(data.error || 'Cannot load order')
          return
        }
        setOrder(data.order)
      })
      .catch(() => setError('Cannot load order'))
  }, [id])

  return (
    <>
      <Head>
        <title>Order #{id} - FANG</title>
      </Head>
      <div className="min-h-screen bg-white text-black pt-24 px-6 md:px-8 pb-20">
        <div className="max-w-5xl mx-auto space-y-6">
          <h1 className="text-lg tracking-[0.22em]">ORDER INVOICE</h1>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          {!order && !error && <p className="text-sm">Loading...</p>}

          {order && (
            <>
              <section className="border border-black/10 p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p><strong>Order ID:</strong> {order.id}</p>
                  <p><strong>Status:</strong> {order.status}</p>
                  <p><strong>Payment:</strong> {order.paymentMethod}</p>
                  <p><strong>Created:</strong> {new Date(order.createdAt).toLocaleString()}</p>
                </div>
                <div>
                  <p><strong>Customer:</strong> {order.shippingName}</p>
                  <p><strong>Email:</strong> {order.shippingEmail}</p>
                  <p><strong>Phone:</strong> {order.shippingPhone}</p>
                  <p><strong>Address:</strong> {order.shippingAddress}</p>
                </div>
              </section>

              <section className="border border-black/10 p-4 space-y-3">
                <h2 className="text-xs tracking-[0.2em]">ITEMS</h2>
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 border border-black/10 p-3">
                    <img src={item.product.image} alt={item.product.name} className="w-16 h-16 object-cover bg-[#eee]" />
                    <div className="flex-1">
                      <p className="text-sm">{item.product.name}</p>
                      <p className="text-xs text-black/70">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm">{money(item.lineTotalInCents)}</p>
                  </div>
                ))}
              </section>

              <section className="border border-black/10 p-4 text-sm space-y-1">
                <p className="flex justify-between"><span>Subtotal</span><span>{money(order.subtotalInCents)}</span></p>
                <p className="flex justify-between"><span>Discount</span><span>-{money(order.discountInCents)}</span></p>
                <p className="flex justify-between"><span>Shipping</span><span>{money(order.shippingInCents)}</span></p>
                <p className="flex justify-between"><span>Tax</span><span>{money(order.taxInCents)}</span></p>
                <p className="flex justify-between font-semibold border-t border-black/10 pt-2"><span>Total</span><span>{money(order.totalInCents)}</span></p>
                <p className="text-xs text-black/70 pt-2">
                  Estimated delivery: {new Date(order.createdAt).toDateString()} + 4-9 days
                </p>
              </section>
            </>
          )}
        </div>
      </div>
    </>
  )
}
