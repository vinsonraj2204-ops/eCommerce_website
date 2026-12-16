import type { Line } from '../types'

/** Known demo coupon codes and their discount rates. */
export const couponRate = (code: string): number =>
  code === 'REST10' ? 0.10
    : code === 'SLEEP20' ? 0.20
      : code === 'NEW1500' ? 0.15
        : 0

export type Totals = {
  sub: number
  original: number
  couponAmount: number
  shipping: number
  total: number
  saved: number
}

/** Computes cart totals including coupon and shipping. */
export const totals = (cart: Line[], coupon: string, shipping = 0): Totals => {
  const sub = cart.reduce((total, item) => total + item.unit * item.qty, 0)
  const original = cart.reduce((total, item) => total + item.original * item.qty, 0)
  const couponAmount = Math.round(sub * couponRate(coupon))
  return {
    sub,
    original,
    couponAmount,
    shipping,
    total: sub - couponAmount + shipping,
    saved: original - sub + couponAmount,
  }
}
