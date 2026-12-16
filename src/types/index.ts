// ── Size pricing ───────────────────────────────────────────────────────────────
/** Per-size base price for a product. Keys are size names. */
export type SizePricing = Record<string, { price: number; old: number }>

// ── Product ────────────────────────────────────────────────────────────────────
export type Product = {
  id: string
  name: string
  category: string
  type: string
  image: string
  images?: string[]
  price: number          // base (smallest/default size) sale price
  old: number            // base MRP
  sizePricing?: SizePricing  // optional per-size override
  rating: number
  reviews: number
  firmness: string
  thickness: number
  material: string
  sleep: string
  copy: string
  badge: string
  sizes?: string[]
  highlights?: string[]
  specs?: Record<string, string>
  reviewList?: ReviewItem[]
  ratingBreakdown?: [number, number][]  // [[5, 68], [4, 20], ...] percentages
  inStock?: boolean
  tags?: string[]        // e.g. ['offer', 'new', 'bundle']
  bundleWith?: string[]  // product IDs this can be bundled with
}

// ── Review ────────────────────────────────────────────────────────────────────
export type ReviewItem = {
  name: string
  city: string
  quote: string
  rating: number
  date: string
  verified?: boolean
  helpful?: number
  demo?: boolean      // seeded catalogue content — clearly not a real customer
  id?: string         // stable id for locally submitted reviews
}

// ── Variant ───────────────────────────────────────────────────────────────────
export type Variant = { size: string; thickness: number; firmness: string }

// ── Cart line ─────────────────────────────────────────────────────────────────
export type Line = Variant & {
  key: string
  id: string
  qty: number
  unit: number      // actual sale price at time of add
  original: number  // MRP at time of add
}

// ── Order ─────────────────────────────────────────────────────────────────────
export type Order = {
  id: string
  lines: Line[]
  total: number
  step: number
  date: string
  email: string
  estimate: string
}

// ── Customer ──────────────────────────────────────────────────────────────────
export type Customer = {
  name: string
  email: string
  mobile: string
}

// ── Address ───────────────────────────────────────────────────────────────────
export type Address = {
  street: string
  city: string
  state: string
  pin: string
}

// ── Support ticket ────────────────────────────────────────────────────────────
export type Ticket = {
  id: string
  topic: string
  message: string
}

// ── Offer ─────────────────────────────────────────────────────────────────────
export type OfferType = 'percent' | 'flat' | 'bundle' | 'combo' | 'clearance'

export type Offer = {
  id: string
  title: string
  description: string
  type: OfferType
  value: number          // e.g. 30 for 30% off, or 2000 for flat ₹2000 off
  code?: string          // coupon code if applicable
  productIds?: string[]  // specific products; empty = category-wide
  categoryIds?: string[] // categories this applies to
  bundleWith?: string[]  // companion product IDs this offer can bundle with
  minOrderValue?: number
  maxDiscount?: number   // cap for percent offers
  startDate: string      // ISO date string
  endDate: string        // ISO date string — expired offers auto-inactive
  image?: string
  badge?: string
  active: boolean
}

// ── Action types ──────────────────────────────────────────────────────────────
export type CardActions = {
  wish: string[]
  toggleWish: (id: string) => void
  quick: (id: string) => void
  add: (p: Product, v?: Variant, qty?: number, show?: boolean) => void
  compare: string[]
  toggleCompare: (id: string) => void
}

export type CartActions = {
  changeQty: (key: string, qty: number) => void
  remove: (key: string) => void
  save: (line: Line) => void
  restore: (line: Line) => void
}

export type Overlay = 'search' | 'cart' | 'menu' | 'quick' | 'compare'
