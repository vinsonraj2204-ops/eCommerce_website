import { useEffect, useRef, type ReactNode } from 'react'
import { iconBtn, Icon } from './primitives'
import {
  motion,
  backdropVariants,
  drawerVariants,
  centerVariants,
} from './motion'

/**
 * Animated modal shell.
 *
 * - `side` renders a drawer sliding in from the right (cart, filters, chat).
 * - default renders a centered card that settles into place (search, quick view, compare).
 *
 * Replaces the previous native <dialog> so exit animations work under
 * AnimatePresence. Escape-to-close, body scroll lock, and focus restoration
 * are handled manually here to keep the same keyboard behaviour.
 */
export function Modal({
  title: heading,
  close,
  children,
  side = false,
}: {
  title: string
  close: () => void
  children: ReactNode
  side?: boolean
}) {
  const closeRef = useRef(close)
  closeRef.current = close
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRef.current()
    }
    document.addEventListener('keydown', onKey)

    // Move focus into the panel for keyboard and screen reader users.
    requestAnimationFrame(() => panel.current?.focus())

    return () => {
      document.body.style.overflow = overflow
      document.removeEventListener('keydown', onKey)
      previous?.focus()
    }
  }, [])

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={heading}>
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-ink/55"
        variants={backdropVariants}
        initial="hidden"
        animate="show"
        exit="exit"
        onClick={() => closeRef.current()}
      />
      <motion.div
        ref={panel}
        tabIndex={-1}
        variants={side ? drawerVariants : centerVariants}
        initial="hidden"
        animate="show"
        exit="exit"
        className={
          side
            ? 'absolute inset-y-0 right-0 flex h-full w-full max-w-md flex-col overflow-y-auto bg-paper text-ink shadow-xl outline-none'
            : 'absolute inset-0 m-auto flex max-h-[90dvh] h-fit w-[calc(100%-2rem)] max-w-2xl flex-col overflow-y-auto rounded-2xl bg-paper text-ink shadow-xl outline-none'
        }
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-paper px-5 py-2.5 sm:px-6">
          <h2 className="font-display text-xl font-extrabold">{heading}</h2>
          <button autoFocus className={iconBtn} onClick={close} aria-label="Close dialog">
            <Icon name="x" />
          </button>
        </div>
        <div className="p-5 sm:p-6">{children}</div>
      </motion.div>
    </div>
  )
}
