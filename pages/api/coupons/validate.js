import { z } from 'zod'
import { prisma } from '../../../lib/prisma'
import { sendError, sendMethodNotAllowed } from '../../../lib/api'
import { calculateDiscountInCents } from '../../../lib/coupon'

const schema = z.object({
  code: z.string().min(1),
  subtotalInCents: z.number().int().min(0)
})

export default async function handler(req, res) {
  if (req.method !== 'POST') return sendMethodNotAllowed(res, ['POST'])
  try {
    const payload = schema.parse(req.body)
    const code = payload.code.toUpperCase()
    if (code === 'FIRSTTEE') {
      return res.status(200).json({
        coupon: { code: 'FIRSTTEE', type: 'RULE', value: 0 },
        discountInCents: 0,
        note: 'Áp dụng khi đặt đơn đầu tiên có ít nhất 1 áo tee.'
      })
    }
    if (code === 'B2G1TEE') {
      return res.status(200).json({
        coupon: { code: 'B2G1TEE', type: 'RULE', value: 0 },
        discountInCents: 0,
        note: 'Áp dụng khi đơn có ít nhất 3 áo tee (mua 2 tặng 1).'
      })
    }
    const coupon = await prisma.coupon.findUnique({ where: { code } })
    if (!coupon || !coupon.active) {
      return res.status(404).json({ error: 'Coupon not found or inactive' })
    }
    if (coupon.expiresAt && coupon.expiresAt < new Date()) {
      return res.status(400).json({ error: 'Coupon expired' })
    }
    if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
      return res.status(400).json({ error: 'Coupon usage limit reached' })
    }
    if (payload.subtotalInCents < coupon.minOrderAmount) {
      return res.status(400).json({ error: 'Order amount does not meet coupon minimum' })
    }

    const discountInCents = calculateDiscountInCents(coupon, payload.subtotalInCents)
    return res.status(200).json({
      coupon: {
        id: coupon.id,
        code: coupon.code,
        type: coupon.type,
        value: coupon.value
      },
      discountInCents
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message })
    }
    return sendError(res, error)
  }
}
