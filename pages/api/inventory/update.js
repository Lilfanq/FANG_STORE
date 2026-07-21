import { z } from 'zod'
import { prisma } from '../../../lib/prisma'
import { inventoryEvents } from '../../../lib/inventoryEvents'
import { requireAuth } from '../../../lib/auth'
import { sendError, sendMethodNotAllowed } from '../../../lib/api'

const schema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().min(0),
  lowStockThreshold: z.number().int().min(1).optional()
})

export default async function handler(req, res) {
  if (req.method !== 'POST') return sendMethodNotAllowed(res, ['POST'])
  try {
    await requireAuth(req, ['ADMIN'])
    const payload = schema.parse(req.body)

    const inventory = await prisma.inventory.upsert({
      where: { productId: payload.productId },
      update: {
        quantity: payload.quantity,
        lowStockThreshold: payload.lowStockThreshold
      },
      create: {
        productId: payload.productId,
        quantity: payload.quantity,
        lowStockThreshold: payload.lowStockThreshold || 5
      }
    })

    inventoryEvents.emit('inventory.updated', {
      productId: payload.productId,
      quantity: inventory.quantity,
      lowStockThreshold: inventory.lowStockThreshold
    })

    return res.status(200).json({ inventory })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message })
    }
    return sendError(res, error)
  }
}
