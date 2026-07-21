import { prisma } from '../../../lib/prisma'
import { requireAuth } from '../../../lib/auth'
import { sendError, sendMethodNotAllowed } from '../../../lib/api'

export default async function handler(req, res) {
  if (req.method !== 'GET') return sendMethodNotAllowed(res, ['GET'])
  try {
    const user = await requireAuth(req)
    const orders = await prisma.order.findMany({
      where: { userId: user.id },
      include: {
        items: {
          include: {
            product: {
              select: { name: true, image: true }
            }
          }
        },
        payment: true
      },
      orderBy: { createdAt: 'desc' }
    })
    return res.status(200).json({ orders })
  } catch (error) {
    return sendError(res, error)
  }
}
