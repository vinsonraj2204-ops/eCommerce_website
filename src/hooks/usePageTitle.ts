import { useEffect } from 'react'

const SITE = 'Restwell'

export function usePageTitle(title: string) {
  useEffect(() => {
    const prev = document.title
    document.title = title ? `${title} — ${SITE}` : `${SITE} — Better Sleep Starts Here`
    return () => { document.title = prev }
  }, [title])
}
