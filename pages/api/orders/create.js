import Stripe from 'stripe'
import { z } from 'zod'
import { prisma } from '../../../lib/prisma'
import { requireAuth } from '../../../lib/auth'
import { sendError, sendMethodNotAllowed } from '../../../lib/api'
import { calculateDiscountInCents } from '../../../lib/coupon'
import { sendOrderEmail } from '../../../lib/email'
import { inventoryEvents } from '../../../lib/inventoryEvents'

const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null

const schema = z.object({
  items: z.array(z.object({
    productId: z.string().min(1),
    quantity: z.number().int().min(1)
  })).min(1),
  paymentMethod: z.enum(['CARD', 'COD', 'BANK_TRANSFER']),
  couponCode: z.string().optional(),
  shipping: z.object({
    fullName: z.string().min(2),
    email: z.string().email(),
    phone: z.string().min(6),
    address: z.string().min(8)
  })
})

const SHIPPING_IN_CENTS = 1000
const TAX_RATE = 0.08

function addDays(date, days) {
  const cloned = new Date(date)
  cloned.setDate(cloned.getDate() + days)
  return cloned
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return sendMethodNotAllowed(res, ['POST'])
  try {
    const user = await requireAuth(req)
    const payload = schema.parse(req.body)

    const productIds = payload.items.map((item) => item.productId)
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
      include: { inventory: true }
    })
    if (products.length !== payload.items.length) {
      return res.status(400).json({ error: 'One or more products are invalid' })
    }

    const requestedByProduct = payload.items.reduce((acc, item) => {
      acc[item.productId] = item.quantity
      return acc
    }, {})

    for (const product of products) {
      const available = product.inventory?.quantity || 0
      const requestedQty = requestedByProduct[product.id]
      if (available < requestedQty) {
        return res.status(400).json({
          error: `Insufficient stock for ${product.name}`,
          productId: product.id,
          available
        })
      }
    }

    const subtotalInCents = products.reduce((sum, product) => {
      return sum + product.priceInCents * requestedByProduct[product.id]
    }, 0)

    let coupon = null
    let promotionNote = null
    let discountInCents = 0
    if (payload.couponCode) {
      const normalizedCode = payload.couponCode.toUpperCase()
      const userOrderCount = await prisma.order.count({ where: { userId: user.id } })
      if (normalizedCode === 'FIRSTTEE') {
        if (userOrderCount > 0) {
          return res.status(400).json({ error: 'FIRSTTEE chỉ áp dụng cho đơn hàng đầu tiên' })
        }
        const teeItems = products.filter((product) => product.name.toLowerCase().includes('tee'))
        if (teeItems.length === 0) {
          return res.status(400).json({ error: 'Đơn hàng cần có ít nhất 1 áo tee để áp dụng FIRSTTEE' })
        }
        const cheapestTee = teeItems
          .map((item) => item.priceInCents)
          .sort((a, b) => a - b)[0]
        discountInCents = cheapestTee
        promotionNote = 'FIRSTTEE: free 1 tee for first order'
      } else if (normalizedCode === 'B2G1TEE') {
        const teeLineItems = products
          .filter((product) => product.name.toLowerCase().includes('tee'))
          .flatMap((product) => {
            const qty = requestedByProduct[product.id]
            return Array.from({ length: qty }, () => product.priceInCents)
          })
          .sort((a, b) => a - b)
        if (teeLineItems.length < 3) {
          return res.status(400).json({ error: 'B2G1TEE yêu cầu tối thiểu 3 áo tee' })
        }
        const freeCount = Math.floor(teeLineItems.length / 3)
        discountInCents = teeLineItems.slice(0, freeCount).reduce((sum, priceInCents) => sum + priceInCents, 0)
        promotionNote = 'B2G1TEE: buy 2 get 1 tee'
      } else {
        coupon = await prisma.coupon.findUnique({
          where: { code: normalizedCode }
        })
        if (!coupon || !coupon.active) {
          return res.status(400).json({ error: 'Coupon invalid' })
        }
        if (coupon.expiresAt && coupon.expiresAt < new Date()) {
          return res.status(400).json({ error: 'Coupon expired' })
        }
        if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
          return res.status(400).json({ error: 'Coupon usage limit reached' })
        }
        if (subtotalInCents < coupon.minOrderAmount) {
          return res.status(400).json({ error: 'Coupon minimum order not reached' })
        }
        discountInCents = calculateDiscountInCents(coupon, subtotalInCents)
      }
    }

    const taxedBase = Math.max(0, subtotalInCents - discountInCents)
    const taxInCents = Math.round(taxedBase * TAX_RATE)
    const totalInCents = taxedBase + taxInCents + SHIPPING_IN_CENTS

    const order = await prisma.$transaction(async (tx) => {
      for (const product of products) {
        await tx.inventory.update({
          where: { productId: product.id },
          data: {
            quantity: {
              decrement: requestedByProduct[product.id]
            }
          }
        })
      }

      if (coupon) {
        await tx.coupon.update({
          where: { id: coupon.id },
          data: { usedCount: { increment: 1 } }
        })
      }

      const createdOrder = await tx.order.create({
        data: {
          userId: user.id,
          paymentMethod: payload.paymentMethod,
          subtotalInCents,
          discountInCents,
          shippingInCents: SHIPPING_IN_CENTS,
          taxInCents,
          totalInCents,
          shippingName: payload.shipping.fullName,
          shippingEmail: payload.shipping.email,
          shippingPhone: payload.shipping.phone,
          shippingAddress: payload.shipping.address,
          couponId: coupon?.id,
          items: {
            create: products.map((product) => ({
              productId: product.id,
              quantity: requestedByProduct[product.id],
              unitPriceInCents: product.priceInCents,
              lineTotalInCents: product.priceInCents * requestedByProduct[product.id]
            }))
          },
          payment: {
            create: {
              method: payload.paymentMethod,
              status: payload.paymentMethod === 'CARD' ? 'REQUIRES_ACTION' : 'SUCCESS',
              provider: payload.paymentMethod === 'CARD' ? 'stripe' : payload.paymentMethod.toLowerCase(),
              amountInCents: totalInCents
            }
          },
          status: payload.paymentMethod === 'CARD' ? 'PENDING' : 'PAID'
        },
        include: {
          items: true
        }
      })

      return createdOrder
    })

    products.forEach((product) => {
      inventoryEvents.emit('inventory.updated', {
        productId: product.id,
        quantity: (product.inventory?.quantity || 0) - requestedByProduct[product.id]
      })
    })

    let stripeClientSecret = null
    if (payload.paymentMethod === 'CARD') {
      if (!stripe) {
        return res.status(500).json({ error: 'Stripe is not configured' })
      }
      const paymentIntent = await stripe.paymentIntents.create({
        amount: totalInCents,
        currency: 'usd',
        metadata: { orderId: order.id }
      })
      stripeClientSecret = paymentIntent.client_secret
      await prisma.payment.update({
        where: { orderId: order.id },
        data: { providerPaymentId: paymentIntent.id }
      })
    }

    let emailWarning = null
    try {
      const etaStart = addDays(new Date(), 4)
      const etaEnd = addDays(new Date(), 9)
      await sendOrderEmail({
        to: payload.shipping.email,
        subject: `FANG Order Confirmation #${order.id}`,
        html: `
          <h2>Thank you for your order, ${payload.shipping.fullName}</h2>
          <p>Order ID: <strong>${order.id}</strong></p>
          <p>Total: <strong>$ ${(totalInCents / 100).toFixed(2)}</strong></p>
          <p>Status: ${payload.paymentMethod === 'CARD' ? 'Pending payment' : 'Paid'}</p>
          <p>Estimated delivery: ${etaStart.toDateString()} - ${etaEnd.toDateString()}</p>
          ${promotionNote ? `<p>Promotion: ${promotionNote}</p>` : ''}
        `
      })
    } catch (emailError) {
      emailWarning = emailError instanceof Error ? emailError.message : 'Email sending failed'
    }

    return res.status(201).json({
      orderId: order.id,
      totalInCents,
      subtotalInCents,
      discountInCents,
      shippingInCents: SHIPPING_IN_CENTS,
      taxInCents,
      estimatedDeliveryStart: addDays(new Date(), 4).toISOString(),
      estimatedDeliveryEnd: addDays(new Date(), 9).toISOString(),
      items: products.map((product) => ({
        productId: product.id,
        name: product.name,
        image: product.image,
        quantity: requestedByProduct[product.id],
        unitPriceInCents: product.priceInCents
      })),
      customer: payload.shipping,
      promotionNote,
      paymentMethod: payload.paymentMethod,
      stripeClientSecret,
      emailWarning
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message })
    }
    return sendError(res, error)
  }
}
