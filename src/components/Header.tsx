import { useEffect, useRef, useState } from 'react'
import { shell, iconBtn, textLink, dark, outline, Icon, Link, Logo, Photo } from './primitives'
import { motion } from './motion'
import { navItems, mattressTypes, pathFor, productPath, catalogue } from '../data/products'
import type { Customer, Overlay } from '../types'

const hero = '/images/hero.webp'
const bedPhoto = (i: number) => `/images/mattress-${i}.webp`

export function Header({ open, count, wished, customer }: {
  open: (overlay: Overlay) => void
  count: number
  wished: number
  customer: Customer | null
}) {
  const [mega, setMega] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mega) return
    function outside(e: PointerEvent) {
      if (!menu.current?.contains(e.target as Node) && !trigger.current?.contains(e.target as Node)) setMega(false)
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') { setMega(false); trigger.current?.focus() }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [mega])

  return (
    <header className="relative z-30 bg-paper">
      {/* Announcement bar */}
      <div className="flex min-h-9 flex-wrap items-center justify-center gap-x-2 bg-ink px-3 py-1.5 text-center text-sm font-semibold text-white sm:py-0">
        <span aria-hidden="true" className="hidden text-[#e8c4ae] sm:block"><Icon name="sparkle" size={14} /></span>
        <span>Up to 35% off sleep essentials</span>
        <span aria-hidden="true" className="text-[#e8c4ae]">·</span>
        <span>Free delivery across India</span>
        <Link to="/shop/Offers" className="hidden text-[#f0c4ad] underline underline-offset-4 sm:inline-flex sm:min-h-11 sm:items-center">
          Shop offers <span className="ml-1" aria-hidden="true">→</span>
        </Link>
      </div>

      {/* Main nav bar */}
      <div className={`${shell} flex min-h-[69px] items-center justify-between gap-2 border-b border-line/70 px-3 sm:px-8 lg:min-h-[76px] lg:px-14`}>
        <div className="flex items-center gap-1">
          <button type="button" className={`${iconBtn} lg:hidden`} aria-label="Open navigation" onClick={() => open('menu')}>
            <Icon name="menu" />
          </button>
          <Logo />
        </div>

        <nav aria-label="Main navigation" className="hidden items-center gap-3 lg:flex xl:gap-6">
          {navItems.map(label => (
            <div className="flex items-center" key={label}>
              {label === 'Mattresses'
                ? <button type="button" className={`${textLink} gap-1`} ref={trigger} aria-expanded={mega} aria-controls="mattress-navigation" onClick={() => setMega(!mega)}>
                    Mattresses <Icon name="chevron" size={13} />
                  </button>
                : <Link to={pathFor(label)} className={`${textLink} ${label === 'Offers' ? 'text-clay' : ''}`}>{label}</Link>
              }
            </div>
          ))}
        </nav>

        <div className="flex items-center sm:gap-0.5">
          <button className={iconBtn} aria-label="Search" onClick={() => open('search')}>
            <Icon name="search" size={21} />
          </button>
          <Link to={customer ? '/account' : '/login'} className={`${iconBtn} hidden sm:grid`}>
            <Icon name="user" size={21} />
            <span className="sr-only">Account</span>
          </Link>
          <Link to="/wishlist" className={iconBtn}>
            <Icon name="heart" size={21} />
            <span className="sr-only">Wishlist ({wished})</span>
            {wished > 0 && <span className="absolute top-0.5 right-0.5 grid min-w-4 place-items-center rounded-full bg-clay px-1 text-xs font-bold text-white">{wished}</span>}
          </Link>
          <button className={iconBtn} aria-label={`Open cart, ${count} items`} onClick={() => open('cart')}>
            <Icon name="bag" size={21} />
            {count > 0 && <span aria-hidden="true" className="absolute top-0.5 right-0.5 grid min-w-4 place-items-center rounded-full bg-clay px-1 text-xs font-bold text-white">{count}</span>}
          </button>
        </div>
      </div>

      {/* Mega menu */}
      {mega && (
        <motion.div
          ref={menu}
          id="mattress-navigation"
          className="absolute inset-x-0 top-full hidden border-b border-line bg-paper shadow-lg lg:block"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={`${shell} grid grid-cols-[1fr_1fr_1.25fr] gap-6 py-6`}>
            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-[.18em] text-clay">Shop by type</p>
              {[...mattressTypes.map(t => `${t} Mattresses`), 'Mattresses'].map(name => (
                <Link key={name} to={pathFor(name)} className={`flex ${textLink}`} onClick={() => setMega(false)}>
                  {name === 'Mattresses' ? 'Shop all mattresses →' : name}
                </Link>
              ))}
            </div>
            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-[.18em] text-clay">Make it yours</p>
              {[
                ['Find your mattress', '/quiz'],
                ['Mattress firmness guide', '/guide/firmness'],
                ['Size guide', '/guide/size'],
                ['Mattress care guide', '/guide/care'],
                ['Special offers', '/shop/Offers'],
              ].map(([label, to]) => (
                <Link key={label} to={to} className={`flex ${textLink}`} onClick={() => setMega(false)}>{label}</Link>
              ))}
            </div>
            <Link to={productPath('align')} className="overflow-hidden rounded-xl bg-sand" onClick={() => setMega(false)}>
              <Photo className="h-44 w-full" src={bedPhoto(0)} alt="Align Orthopedic Mattress" />
              <p className="p-3 text-sm font-bold">Meet our bestseller: Align Orthopedic →</p>
            </Link>
          </div>
        </motion.div>
      )}
    </header>
  )
}
