export function calculateDiscountInCents(coupon, subtotalInCents) {
  if (coupon.type === 'PERCENT') {
    const percentDiscount = Math.round((subtotalInCents * coupon.value) / 100)
    if (!coupon.maxDiscount) return percentDiscount
    return Math.min(percentDiscount, coupon.maxDiscount)
  }
  return Math.min(coupon.value, subtotalInCents)
}
