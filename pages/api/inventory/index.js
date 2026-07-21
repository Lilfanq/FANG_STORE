import { prisma } from '../../../lib/prisma'
import { sendError, sendMethodNotAllowed } from '../../../lib/api'

export default async function handler(req, res) {
  if (req.method !== 'GET') return sendMethodNotAllowed(res, ['GET'])

  try {
    const inventory = await prisma.inventory.findMany({
      include: {
        product: {
          select: { id: true, name: true, image: true, category: true }
        }
      },
      orderBy: { updatedAt: 'desc' }
    })
    return res.status(200).json({
      inventory: inventory.map((item) => ({
        productId: item.productId,
        productName: item.product.name,
        category: item.product.category,
        quantity: item.quantity,
        lowStockThreshold: item.lowStockThreshold,
        isOutOfStock: item.quantity <= 0,
        isLowStock: item.quantity > 0 && item.quantity <= item.lowStockThreshold,
        updatedAt: item.updatedAt
      }))
    })
  } catch (error) {
    return sendError(res, error)
  }
}
