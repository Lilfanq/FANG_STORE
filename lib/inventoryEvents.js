import { EventEmitter } from 'events'

const globalEvents = globalThis
if (!globalEvents.inventoryEvents) {
  globalEvents.inventoryEvents = new EventEmitter()
}

export const inventoryEvents = globalEvents.inventoryEvents
