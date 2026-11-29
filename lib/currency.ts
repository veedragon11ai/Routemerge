export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function priceSpreadRatio(cheapest: number, priciest: number): string {
  if (cheapest <= 0) return '—';
  const ratio = priciest / cheapest;
  return ratio < 10 ? `${ratio.toFixed(1)}×` : `${Math.round(ratio)}×`;
}