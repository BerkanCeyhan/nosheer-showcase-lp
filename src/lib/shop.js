// Prices and variant IDs checked against the public nosheer.de cart on 2026-12-22.
// Pack prices are automatic Shopify discounts. They only apply within one cut:
// mixing Tanga and Slip breaks the pack price, so the cut is chosen once per pack.
export const PACKS = {
  1: { price: 1790, shipping: 290 },
  3: { price: 3690, shipping: 0 },
  5: { price: 5390, shipping: 0 },
}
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
  (cents / 100).toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €'

// Resolves against Vite's base so the same build works on the domain and in a preview.
export const asset = (path) => `${import.meta.env.BASE_URL}images/${path}`
export const image = (cut, color) => asset(`uw/einzel-${cut.toLowerCase()}-${color.toLowerCase()}.webp`)

// Cart permalink: opens the Shopify checkout with exactly this selection.
export function checkoutUrl({ cut, size, colors }, search = '') {
  const lines = COLORS.map((color) => [VARIANTS[cut][color][size], colors.filter((c) => c === color).length])
    .filter(([, n]) => n > 0)
    .map(([id, n]) => `${id}:${n}`)
    .join(',')
  const params = new URLSearchParams()
  for (const [key, value] of new URLSearchParams(search)) {
    if (key.startsWith('utm_') || key === 'fbclid') params.append(key, value)
  }
  const query = params.toString()
  return `https://nosheer.de/cart/${lines}${query ? `?${query}` : ''}`
}
