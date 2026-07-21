import { prisma } from '../../../lib/prisma'
import { requireAuth } from '../../../lib/auth'
import { sendError, sendMethodNotAllowed } from '../../../lib/api'

export default async function handler(req, res) {
  if (req.method !== 'GET') return sendMethodNotAllowed(res, ['GET'])
  try {
    const user = await requireAuth(req)
    const order = await prisma.order.findUnique({
      where: { id: String(req.query.id) },
      include: {
        user: { select: { id: true, email: true, fullName: true } },
        items: { include: { product: true } },
        payment: true,
        coupon: true
      }
    })
    if (!order) return res.status(404).json({ error: 'Order not found' })
    if (user.role !== 'ADMIN' && order.userId !== user.id) {
      return res.status(403).json({ error: 'Forbidden' })
    }
    return res.status(200).json({ order })
  } catch (error) {
    return sendError(res, error)
  }
}
