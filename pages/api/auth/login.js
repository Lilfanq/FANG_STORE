import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { prisma } from '../../../lib/prisma'
import { sendError, sendMethodNotAllowed } from '../../../lib/api'
import { serializeAuthCookie, signAuthToken } from '../../../lib/auth'

const loginSchema = z.object({
  email: z.string().trim().email().transform((value) => value.toLowerCase()),
  password: z.string().min(1)
})

export default async function handler(req, res) {
  if (req.method !== 'POST') return sendMethodNotAllowed(res, ['POST'])

  try {
    const payload = loginSchema.parse(req.body)
    const userRecord = await prisma.user.findUnique({
      where: { email: payload.email }
    })
    if (!userRecord) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const matched = await bcrypt.compare(payload.password, userRecord.passwordHash)
    if (!matched) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const user = {
      id: userRecord.id,
      email: userRecord.email,
      fullName: userRecord.fullName,
      role: userRecord.role
    }
    const token = signAuthToken(user)
    res.setHeader('Set-Cookie', serializeAuthCookie(token))
    return res.status(200).json({ user })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message })
    }
    return sendError(res, error)
  }
}
