export function sendMethodNotAllowed(res, allowed = []) {
  res.setHeader('Allow', allowed)
  return res.status(405).json({ error: 'Method not allowed' })
}

export function sendError(res, error, fallbackMessage = 'Internal server error') {
  const message = error instanceof Error ? error.message : fallbackMessage
  if (message === 'UNAUTHORIZED') return res.status(401).json({ error: 'Unauthorized' })
  if (message === 'FORBIDDEN') return res.status(403).json({ error: 'Forbidden' })
  if (message === 'NOT_FOUND') return res.status(404).json({ error: 'Not found' })
  if (message.startsWith('VALIDATION:')) {
    return res.status(400).json({ error: message.replace('VALIDATION:', '').trim() })
  }
  if (message.includes('Environment variable not found: DATABASE_URL')) {
    return res.status(500).json({ error: 'Database is not configured. Set DATABASE_URL in .env.local and restart server.' })
  }
  if (message.includes('does not exist in the current database')) {
    return res.status(500).json({ error: 'Database schema is missing. Run prisma migrate and seed scripts.' })
  }
  return res.status(500).json({ error: message || fallbackMessage })
}
