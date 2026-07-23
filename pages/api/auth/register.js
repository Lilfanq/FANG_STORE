import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { prisma } from '../../../lib/prisma'
import { sendError, sendMethodNotAllowed } from '../../../lib/api'
import { serializeAuthCookie, signAuthToken } from '../../../lib/auth'
import { sendWelcomeEmail } from '../../../lib/email'

const registerSchema = z.object({
  email: z.string().trim().email().transform((value) => value.toLowerCase()),
  fullName: z.string().trim().min(2),
  password: z.string().min(8)
})

export default async function handler(req, res) {
  if (req.method !== 'POST') return sendMethodNotAllowed(res, ['POST'])

  try {
    const payload = registerSchema.parse(req.body)
    const existing = await prisma.user.findUnique({ where: { email: payload.email } })
    if (existing) {
      return res.status(409).json({ error: 'Email already exists' })
    }

    const passwordHash = await bcrypt.hash(payload.password, 10)
    const user = await prisma.user.create({
      data: {
        email: payload.email,
        fullName: payload.fullName,
        passwordHash
      },
      select: { id: true, email: true, role: true, fullName: true }
    })

    const token = signAuthToken(user)
    res.setHeader('Set-Cookie', serializeAuthCookie(token))
    let emailWarning = null
    try {
      await sendWelcomeEmail({
        to: user.email,
        fullName: user.fullName
      })
    } catch (error) {
      emailWarning = error instanceof Error ? error.message : 'Welcome email failed'
    }
    return res.status(201).json({ user, emailWarning })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message })
    }
    return sendError(res, error)
  }
}
