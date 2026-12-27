export const computeAveragePrice = (items) => {
  const total = items.reduce((sum, item) => sum + item.priceCents, 0)

  return Math.round(total / items.length)
}
