// Prices and variant IDs checked against the public nosheer.de cart on 2026-12-22.
// Pack prices are automatic Shopify discounts. On that date they only applied within one
// cut. The page lets visitors mix Tanga and Slip, so before going live the discounts
// (regular and sale) must count both products together, otherwise the checkout costs more.
const PACKS = {
  1: { price: 1790, shipping: 290 },
  3: { price: 3690, shipping: 0 },
  5: { price: 5390, shipping: 0 },
}

// New Year sale. The checkout only charges these prices if Shopify has automatic
// discounts with the same amounts and the same end time (2,00 € off 1, 21,00 € off 3,
// 40,00 € off 5).
// Free shipping for the 3-pack needs a threshold of at most 32,70 € in the shop.
// When the sale ends, the bar disappears and the regular prices come back on their own.
export const SALE = {
  ends: Date.parse('2027-01-10T23:59:59+01:00'),
  prices: { 1: 1590, 3: 3270, 5: 4950 },
}

export const lowestPiecePrice = Math.min(...Object.entries(SALE.prices).map(([n, price]) => price / n))

// instead: the struck-through price. One piece compares with its regular price, a pack with
// the same number of pieces bought one by one at the current sale price.
export const packsFor = (onSale) =>
  Object.fromEntries(
    Object.entries(PACKS).map(([n, pack]) => {
      const price = onSale && SALE.prices[n]
      const instead = +n === 1 ? pack.price : SALE.prices[1] * n
      return [n, price ? { ...pack, price, instead } : pack]
    }),
  )
export const CUTS = ['Tanga', 'Slip']
export const COLORS = ['Schwarz', 'Beige']
export const SIZES = ['S', 'M', 'L', 'XL']

const VARIANTS = {
  Tanga: {
    Schwarz: { S: 55362091516169, M: 55362091548937, L: 55362091581705, XL: 55362091614473 },
    Beige: { S: 55362091647241, M: 55362091680009, L: 55362091712777, XL: 55362091745545 },
  },
  Slip: {
    Schwarz: { S: 55377776476425, M: 55377776509193, L: 55377776541961, XL: 55377776574729 },
    Beige: { S: 55377779032329, M: 55377779065097, L: 55377779097865, XL: 55377779130633 },
  },
}

export const euro = (cents) =>
  (cents / 100).toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '\u00a0€'

// Resolves against Vite's base so the same build works on the domain and in a preview.
export const asset = (path) => `${import.meta.env.BASE_URL}images/${path}`
export const image = (cut, color) => asset(`uw/einzel-${cut.toLowerCase()}-${color.toLowerCase()}.webp`)

// Cart permalink: opens the Shopify checkout with exactly this selection.
export function checkoutUrl({ cuts, colors, sizes }, search = '') {
  const quantities = new Map()
  colors.forEach((color, i) => {
    const id = VARIANTS[cuts[i]][color][sizes[i]]
    quantities.set(id, (quantities.get(id) || 0) + 1)
  })
  const lines = [...quantities].map(([id, n]) => `${id}:${n}`).join(',')
  const params = new URLSearchParams()
  for (const [key, value] of new URLSearchParams(search)) {
    if (key.startsWith('utm_') || key === 'fbclid') params.append(key, value)
  }
  const query = params.toString()
  return `https://nosheer.de/cart/${lines}${query ? `?${query}` : ''}`
}
