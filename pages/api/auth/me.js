import { sendError, sendMethodNotAllowed } from '../../../lib/api'
import { requireAuth } from '../../../lib/auth'

export default async function handler(req, res) {
  if (req.method !== 'GET') return sendMethodNotAllowed(res, ['GET'])
  try {
    const user = await requireAuth(req)
    return res.status(200).json({ user })
  } catch (error) {
    return sendError(res, error)
  }
}
