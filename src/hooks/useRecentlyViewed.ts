import { useLocalStorage } from './useLocalStorage'

const MAX = 8

export function useRecentlyViewed(): [string[], (id: string) => void] {
  const [ids, setIds] = useLocalStorage<string[]>('rw:recent', [])

  const push = (id: string) => {
    setIds(prev => {
      const without = prev.filter(x => x !== id)
      return [id, ...without].slice(0, MAX)
    })
  }

  return [ids, push]
}
