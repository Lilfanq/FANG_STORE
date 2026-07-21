import { prisma } from '../../../lib/prisma'
import { sendError, sendMethodNotAllowed } from '../../../lib/api'

export default async function handler(req, res) {
  if (req.method !== 'GET') return sendMethodNotAllowed(res, ['GET'])
  try {
    const { category } = req.query
    const products = await prisma.product.findMany({
      where: category ? { category: String(category) } : undefined,
      include: { inventory: true },
      orderBy: { createdAt: 'desc' }
    })

    const mapped = products.map((product) => ({
      id: product.id,
      name: product.name,
      category: product.category,
      image: product.image,
      priceInCents: product.priceInCents,
      inStock: (product.inventory?.quantity || 0) > 0,
      quantity: product.inventory?.quantity || 0
    }))
    return res.status(200).json({ products: mapped })
  } catch (error) {
    return sendError(res, error)
  }
}
