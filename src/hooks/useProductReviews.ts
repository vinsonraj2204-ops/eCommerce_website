import { useLocalStorage } from './useLocalStorage'
import type { ReviewItem } from '../types'

type Store = Record<string, ReviewItem[]>

/**
 * Locally submitted reviews for a product, persisted to localStorage.
 * Seeded catalogue ratings stay clearly marked as demo data; these are the
 * only reviews the shopper actually wrote.
 */
export function useProductReviews(productId: string): [
  ReviewItem[],
  (r: ReviewItem) => void,
  (id: string) => void,
] {
  const [all, setAll] = useLocalStorage<Store>('rw:reviews', {})
  const list = all[productId] ?? []

  const add = (r: ReviewItem) =>
    setAll(prev => ({ ...prev, [productId]: [r, ...(prev[productId] ?? [])] }))

  const bumpHelpful = (id: string) =>
    setAll(prev => {
      const current = prev[productId] ?? []
      const next = current.map(item =>
        item.id === id ? { ...item, helpful: (item.helpful ?? 0) + 1 } : item
      )
      return { ...prev, [productId]: next }
    })

  return [list, add, bumpHelpful]
}
