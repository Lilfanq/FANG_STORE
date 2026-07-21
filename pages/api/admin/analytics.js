import { prisma } from '../../../lib/prisma'
import { requireAuth } from '../../../lib/auth'
import { sendError, sendMethodNotAllowed } from '../../../lib/api'

function monthKey(date) {
  const d = new Date(date)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

export default async function handler(req, res) {
  if (req.method !== 'GET') return sendMethodNotAllowed(res, ['GET'])
  try {
    await requireAuth(req, ['ADMIN'])

    const [orders, orderItems] = await Promise.all([
      prisma.order.findMany({
        include: { user: { select: { id: true, fullName: true, email: true } } }
      }),
      prisma.orderItem.findMany({
        include: { product: true, order: true }
      })
    ])

    const monthlyMap = {}
    orders.forEach((order) => {
      if (order.status === 'CANCELLED') return
      const key = monthKey(order.createdAt)
      monthlyMap[key] = (monthlyMap[key] || 0) + order.totalInCents
    })
    const monthlyRevenue = Object.entries(monthlyMap)
      .sort(([a], [b]) => (a < b ? -1 : 1))
      .map(([month, revenueInCents]) => ({ month, revenueInCents }))

    const productMap = {}
    orderItems.forEach((item) => {
      if (item.order.status === 'CANCELLED') return
      if (!productMap[item.productId]) {
        productMap[item.productId] = {
          productId: item.productId,
          name: item.product.name,
          unitsSold: 0,
          revenueInCents: 0
        }
      }
      productMap[item.productId].unitsSold += item.quantity
      productMap[item.productId].revenueInCents += item.lineTotalInCents
    })
    const topProducts = Object.values(productMap)
      .sort((a, b) => b.unitsSold - a.unitsSold)
      .slice(0, 10)

    const customerMap = {}
    orders.forEach((order) => {
      if (order.status === 'CANCELLED') return
      if (!customerMap[order.userId]) {
        customerMap[order.userId] = {
          userId: order.userId,
          fullName: order.user.fullName,
          email: order.user.email,
          ordersCount: 0,
          spendInCents: 0
        }
      }
      customerMap[order.userId].ordersCount += 1
      customerMap[order.userId].spendInCents += order.totalInCents
    })
    const topCustomers = Object.values(customerMap)
      .sort((a, b) => b.spendInCents - a.spendInCents)
      .slice(0, 10)

    return res.status(200).json({
      monthlyRevenue,
      topProducts,
      topCustomers
    })
  } catch (error) {
    return sendError(res, error)
  }
}
