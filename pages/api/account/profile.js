import { z } from 'zod'
import { prisma } from '../../../lib/prisma'
import { requireAuth } from '../../../lib/auth'
import { sendError, sendMethodNotAllowed } from '../../../lib/api'

const updateSchema = z.object({
  fullName: z.string().min(2).optional(),
  phone: z.string().min(6).optional(),
  address: z.string().min(8).optional()
})

export default async function handler(req, res) {
  try {
    const user = await requireAuth(req)
    if (req.method === 'GET') {
      const profile = await prisma.user.findUnique({
        where: { id: user.id },
        select: {
          id: true,
          email: true,
          fullName: true,
          phone: true,
          address: true,
          role: true,
          createdAt: true
        }
      })
      const orders = await prisma.order.findMany({
        where: { userId: user.id },
        include: { items: { include: { product: true } }, payment: true },
        orderBy: { createdAt: 'desc' }
      })
      return res.status(200).json({ profile, orders })
    }

    if (req.method === 'PATCH') {
      const payload = updateSchema.parse(req.body)
      const updated = await prisma.user.update({
        where: { id: user.id },
        data: {
          fullName: payload.fullName,
          phone: payload.phone,
          address: payload.address
        },
        select: {
          id: true,
          email: true,
          fullName: true,
          phone: true,
          address: true,
          role: true
        }
      })
      return res.status(200).json({ profile: updated })
    }
    return sendMethodNotAllowed(res, ['GET', 'PATCH'])
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message })
    }
    return sendError(res, error)
  }
}
