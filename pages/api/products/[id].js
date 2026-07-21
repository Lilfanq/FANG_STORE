import { prisma } from '../../../lib/prisma'
import { sendError, sendMethodNotAllowed } from '../../../lib/api'

export default async function handler(req, res) {
  if (req.method !== 'GET') return sendMethodNotAllowed(res, ['GET'])
  try {
    const product = await prisma.product.findUnique({
      where: { id: String(req.query.id) },
      include: { inventory: true }
    })
    if (!product) return res.status(404).json({ error: 'Product not found' })
    return res.status(200).json({
      product: {
        id: product.id,
        quantity: product.inventory?.quantity || 0,
        inStock: (product.inventory?.quantity || 0) > 0
      }
    })
  } catch (error) {
    return sendError(res, error)
  }
}
