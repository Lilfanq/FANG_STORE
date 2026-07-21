import { z } from 'zod'
import { prisma } from '../../../lib/prisma'
import { requireAuth } from '../../../lib/auth'
import { sendError, sendMethodNotAllowed } from '../../../lib/api'

const updateSchema = z.object({
  orderId: z.string().min(1),
  status: z.enum(['PENDING', 'PAID', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'])
})

export default async function handler(req, res) {
  try {
    await requireAuth(req, ['ADMIN'])
    if (req.method === 'GET') {
      const orders = await prisma.order.findMany({
        include: {
          user: { select: { fullName: true, email: true } },
          payment: true,
          items: { include: { product: { select: { name: true } } } }
        },
        orderBy: { createdAt: 'desc' }
      })
      return res.status(200).json({ orders })
    }
    if (req.method === 'PATCH') {
      const payload = updateSchema.parse(req.body)
      const order = await prisma.order.update({
        where: { id: payload.orderId },
        data: { status: payload.status }
      })
      return res.status(200).json({ order })
    }
    return sendMethodNotAllowed(res, ['GET', 'PATCH'])
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message })
    }
    return sendError(res, error)
  }
}
