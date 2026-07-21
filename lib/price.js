export function parsePriceToCents(price) {
  if (typeof price === 'number') {
    return Math.round(price * 100)
  }
  if (typeof price !== 'string') {
    throw new Error('Invalid price type')
  }
  const numeric = Number.parseFloat(price.replace(/[^0-9.]/g, ''))
  if (Number.isNaN(numeric)) {
    throw new Error(`Cannot parse price: ${price}`)
  }
  return Math.round(numeric * 100)
}

export function centsToDisplay(cents) {
  return `$ ${(cents / 100).toFixed(2)}`
}
