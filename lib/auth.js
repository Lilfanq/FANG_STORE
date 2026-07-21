import jwt from 'jsonwebtoken'
import { prisma } from './prisma'

const TOKEN_NAME = 'fang_token'

function getJwtSecret() {
  if (!process.env.JWT_SECRET) {
    if (process.env.NODE_ENV !== 'production') {
      process.env.JWT_SECRET = 'fang-dev-secret'
    } else {
      throw new Error('JWT_SECRET is not configured')
    }
  }
  return process.env.JWT_SECRET
}

export function signAuthToken(user) {
  return jwt.sign(
    { sub: user.id, role: user.role, email: user.email },
    getJwtSecret(),
    { expiresIn: '7d' }
  )
}

export function serializeAuthCookie(token) {
  const maxAge = 60 * 60 * 24 * 7
  return `${TOKEN_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}`
}

export function clearAuthCookie() {
  return `${TOKEN_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`
}

export function readCookie(req, key) {
  const header = req.headers.cookie
  if (!header) return null
  const pairs = header.split(';').map((entry) => entry.trim().split('='))
  const found = pairs.find(([cookieKey]) => cookieKey === key)
  return found ? decodeURIComponent(found[1] || '') : null
}

export function verifyAuthToken(token) {
  return jwt.verify(token, getJwtSecret())
}

export async function requireAuth(req, roles = []) {
  const token = readCookie(req, TOKEN_NAME)
  if (!token) {
    throw new Error('UNAUTHORIZED')
  }
  const payload = verifyAuthToken(token)
  const user = await prisma.user.findUnique({
    where: { id: payload.sub },
    select: { id: true, email: true, fullName: true, role: true }
  })
  if (!user) {
    throw new Error('UNAUTHORIZED')
  }
  if (roles.length > 0 && !roles.includes(user.role)) {
    throw new Error('FORBIDDEN')
  }
  return user
}
