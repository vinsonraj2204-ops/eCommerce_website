import type { Product, CardActions } from '../types'
import { money, dark, outline, textLink, iconBtn, Link, Photo, Icon } from './primitives'
import { productPath, productSizes, discount } from '../data/products'
import { motion, AnimatePresence } from './motion'

function Rating({ p }: { p: Product }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-1.5 text-sm">
      <span className="text-clay"><Icon name="star" size={15} fill="currentColor" /></span>
      <b>{p.rating.toFixed(1)}</b>
      <span className="text-muted">({p.reviews.toLocaleString('en-IN')} reviews)</span>
    </span>
  )
}

export function Price({ p, extra = 0 }: { p: Product; extra?: number }) {
  const totalPrice = p.price + extra
  const totalOld = p.old + extra
  const pct = Math.round((totalOld - totalPrice) / totalOld * 100)
  return (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      <strong className="font-display text-lg font-extrabold">{money(totalPrice)}</strong>
      <s className="text-sm text-muted">{money(totalOld)}</s>
      <span className="rounded bg-[#e5efe6] px-1.5 py-0.5 text-xs font-bold text-moss">{pct}% off</span>
    </div>
  )
}

export function DiscountBadge({ p }: { p: Product }) {
  const pct = discount(p)
  return pct > 0 ? <span className="rounded bg-[#e5efe6] px-1.5 py-0.5 text-xs font-bold text-moss">{pct}% off</span> : null
}

export function ProductCard({ p, actions, compact = false, list = false }: { p: Product; actions: CardActions; compact?: boolean; list?: boolean }) {
  const wished = actions.wish.includes(p.id)
  const compared = actions.compare.includes(p.id)
  return (
    <motion.article
      className={`relative grid overflow-hidden rounded-xl border border-line bg-white ${list ? 'sm:grid-cols-[230px_1fr]' : ''}`}
      whileHover={{ y: -3, boxShadow: '0 8px 24px rgba(23,44,63,0.09)' }}
      transition={{ duration: 0.2 }}
    >
      <div className="relative self-start">
        <Link to={productPath(p.id)} className="block overflow-hidden bg-sand">
          <Photo src={p.image} alt={p.name} className={`aspect-[1.32] w-full transition-transform duration-300 hover:scale-105 ${list ? 'sm:aspect-square' : ''}`} />
        </Link>
        <span className="absolute top-2 left-2 max-w-[calc(100%-56px)] rounded-md bg-paper px-2 py-1 text-xs font-bold text-clay sm:top-3 sm:left-3">{p.badge}</span>
        <motion.button
          type="button"
          aria-label={wished ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}
          aria-pressed={wished}
          onClick={() => actions.toggleWish(p.id)}
          className={`${iconBtn} absolute top-1 right-1 bg-white sm:top-2 sm:right-2 ${wished ? 'text-clay' : ''}`}
          whileTap={{ scale: 0.8 }}
          animate={wished ? { scale: [1, 1.3, 1] } : {}}
          transition={{ duration: 0.25 }}
        >
          <Icon name="heart" size={19} fill={wished ? 'currentColor' : 'none'} />
        </motion.button>
      </div>
      <div className="flex min-w-0 flex-col gap-2 p-3 sm:p-5">
        <Rating p={p} />
        <Link to={productPath(p.id)} className="inline-flex min-h-11 items-center font-display text-base leading-tight font-extrabold hover:underline sm:min-h-0 sm:text-lg">
          {p.name}
        </Link>
        <p className="text-sm text-muted">{p.copy}</p>
        <Price p={p} />
        <p className="text-sm text-muted">EMI from {money(Math.ceil(p.price / 12))}/mo</p>
        {!compact && <p className="text-sm text-muted">{productSizes(p).join(' · ')}</p>}
        <div className="mt-auto grid gap-2 pt-2 sm:flex sm:flex-wrap">
          {compact
            ? <Link to={productPath(p.id)} className={`${textLink} text-clay`}>Explore <Icon name="arrow" size={16} /></Link>
            : (
              <>
                <button className={dark} onClick={() => actions.add(p)}>Add to cart</button>
                <button className={outline} onClick={() => actions.quick(p.id)}>Quick view</button>
                <button className={textLink} aria-pressed={compared} onClick={() => actions.toggleCompare(p.id)}>
                  <Icon name={compared ? 'check' : 'plus'} size={16} />{compared ? 'Added' : 'Compare'}
                </button>
              </>
            )}
        </div>
      </div>
    </motion.article>
  )
}

export { Rating }
