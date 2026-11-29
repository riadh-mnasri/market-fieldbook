export function projectCapital({ capital, monthly, years, rate, fees, inflation }) {
  const netAnnual = (1 + rate / 100) * (1 - fees / 100)
  const monthlyFactor = netAnnual ** (1 / 12)
  let nominal = capital
  for (let month = 0; month < years * 12; month++) {
    nominal = nominal * monthlyFactor + monthly
  }
  return {
    nominal,
    contributed: capital + monthly * years * 12,
    real: nominal / (1 + inflation / 100) ** years
  }
}

export function simulateOrder({ quantity, limit }) {
  const offers = [{ price: 50, available: 3 }, { price: 52, available: 5 }]
  let filled = 0
  let subtotal = 0
  for (const { price, available } of offers) {
    if (price > limit) break
    const count = Math.min(quantity - filled, available)
    subtotal += price * count
    filled += count
  }
  const fee = filled ? 1 : 0
  return { filled, subtotal, fee, remaining: quantity - filled }
}
