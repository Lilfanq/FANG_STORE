import { z } from 'zod'
import { prisma } from '../../../lib/prisma'
import { requireAuth } from '../../../lib/auth'
import { sendError, sendMethodNotAllowed } from '../../../lib/api'

const createSchema = z.object({
  code: z.string().min(2),
  type: z.enum(['PERCENT', 'FIXED']),
  value: z.number().int().min(1),
  minOrderAmount: z.number().int().min(0).optional(),
  maxDiscount: z.number().int().min(0).optional(),
  usageLimit: z.number().int().min(1).optional(),
  expiresAt: z.string().datetime().optional()
})

export default async function handler(req, res) {
  try {
    const user = await requireAuth(req, ['ADMIN'])
    if (req.method === 'GET') {
      const coupons = await prisma.coupon.findMany({
        orderBy: { createdAt: 'desc' }
      })
      return res.status(200).json({ coupons })
    }
    if (req.method === 'POST') {
      const payload = createSchema.parse(req.body)
      const coupon = await prisma.coupon.create({
        data: {
          code: payload.code.toUpperCase(),
          type: payload.type,
          value: payload.value,
          minOrderAmount: payload.minOrderAmount || 0,
          maxDiscount: payload.maxDiscount,
          usageLimit: payload.usageLimit,
          expiresAt: payload.expiresAt ? new Date(payload.expiresAt) : null,
          createdById: user.id
        }
      })
      return res.status(201).json({ coupon })
    }
    return sendMethodNotAllowed(res, ['GET', 'POST'])
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message })
    }
    return sendError(res, error)
  }
}
