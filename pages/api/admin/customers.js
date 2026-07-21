import { prisma } from '../../../lib/prisma'
import { requireAuth } from '../../../lib/auth'
import { sendError, sendMethodNotAllowed } from '../../../lib/api'

export default async function handler(req, res) {
  if (req.method !== 'GET') return sendMethodNotAllowed(res, ['GET'])
  try {
    await requireAuth(req, ['ADMIN'])
    const customers = await prisma.user.findMany({
      where: { role: 'CUSTOMER' },
      select: {
        id: true,
        fullName: true,
        email: true,
        createdAt: true,
        orders: {
          select: {
            id: true,
            totalInCents: true,
            status: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    const transformed = customers.map((customer) => ({
      id: customer.id,
      fullName: customer.fullName,
      email: customer.email,
      createdAt: customer.createdAt,
      ordersCount: customer.orders.length,
      lifetimeValueInCents: customer.orders
        .filter((order) => order.status !== 'CANCELLED')
        .reduce((sum, order) => sum + order.totalInCents, 0)
    }))
    return res.status(200).json({ customers: transformed })
  } catch (error) {
    return sendError(res, error)
  }
}
