import { prisma } from '../../../lib/prisma'
import { requireAuth } from '../../../lib/auth'
import { sendError, sendMethodNotAllowed } from '../../../lib/api'

export default async function handler(req, res) {
  if (req.method !== 'GET') return sendMethodNotAllowed(res, ['GET'])
  try {
    await requireAuth(req, ['ADMIN'])

    const [orders, customers, inventory] = await Promise.all([
      prisma.order.findMany({
        select: { id: true, totalInCents: true, status: true, createdAt: true }
      }),
      prisma.user.count({ where: { role: 'CUSTOMER' } }),
      prisma.inventory.findMany({
        include: { product: { select: { name: true } } }
      })
    ])

    const revenueInCents = orders
      .filter((order) => order.status !== 'CANCELLED')
      .reduce((sum, order) => sum + order.totalInCents, 0)
    const orderCount = orders.length
    const outOfStockCount = inventory.filter((item) => item.quantity <= 0).length
    const lowStockCount = inventory.filter(
      (item) => item.quantity > 0 && item.quantity <= item.lowStockThreshold
    ).length

    return res.status(200).json({
      revenueInCents,
      orderCount,
      customers,
      outOfStockCount,
      lowStockCount
    })
  } catch (error) {
    return sendError(res, error)
  }
}
