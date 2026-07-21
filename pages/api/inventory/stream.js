import { inventoryEvents } from '../../../lib/inventoryEvents'

export const config = {
  api: {
    bodyParser: false
  }
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET'])
    return res.status(405).end('Method not allowed')
  }

  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    Connection: 'keep-alive',
    'Cache-Control': 'no-cache, no-transform'
  })

  res.write('event: connected\ndata: {"ok": true}\n\n')

  const onUpdate = (payload) => {
    res.write(`event: inventory\ndata: ${JSON.stringify(payload)}\n\n`)
  }
  inventoryEvents.on('inventory.updated', onUpdate)

  const heartbeat = setInterval(() => {
    res.write('event: heartbeat\ndata: {}\n\n')
  }, 15000)

  req.on('close', () => {
    clearInterval(heartbeat)
    inventoryEvents.off('inventory.updated', onUpdate)
    res.end()
  })
}
