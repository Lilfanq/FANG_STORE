import { clearAuthCookie } from '../../../lib/auth'
import { sendMethodNotAllowed } from '../../../lib/api'

export default async function handler(req, res) {
  if (req.method !== 'POST') return sendMethodNotAllowed(res, ['POST'])
  res.setHeader('Set-Cookie', clearAuthCookie())
  return res.status(200).json({ ok: true })
}
