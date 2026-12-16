import { useEffect, useRef, useState } from 'react'
import { shell, dark, outline, textLink, eyebrow, title, iconBtn, money, Icon, Photo, Link, Crumbs, Quantity, Choices, PinCheck, Accordions, SectionHeading } from '../components/primitives'
import { ProductCard } from '../components/ProductCard'
import { Rating } from '../components/ProductCard'
import { products, findProduct, productSizes, pathFor, productPath, faq, testimonials, delivery, priceForSize, emiPlans, emiMonthly, offersForProduct } from '../data/products'
import { PageTransition, RevealSection, StaggerGrid, StaggerItem, motion, AnimatePresence } from '../components/motion'
import { usePageTitle } from '../hooks/usePageTitle'
import { useProductReviews } from '../hooks/useProductReviews'
import type { Product, CardActions, Variant, ReviewItem } from '../types'

const hero = '/images/hero.webp'
const photos = (i: number) => `/images/category-${i}.webp`

function defaultVariant(p: Product): Variant {
  return { size: productSizes(p)[0], thickness: p.thickness, firmness: p.firmness }
}

/** Uses the per-size price table when available, otherwise flat step pricing. */
function sizedPrice(p: Product, size: string) {
  return priceForSize(p.id, size, p.price, p.old)
}

function variantExtra(p: Product, variant: Variant): number {
  // Retained for non-mattress thickness/firmness adjustments
  return Math.max(0, variant.thickness - p.thickness) * 450
}

function Review({ r, onHelpful }: { r: ReviewItem; onHelpful?: () => void }) {
  return (
    <article className="rounded-xl border border-line bg-white p-5">
      <div className="flex items-center justify-between gap-2">
        <div aria-label={`${r.rating} out of 5 stars`} className="flex gap-0.5 text-clay">
          {Array.from({ length: 5 }, (_, i) => <Icon key={i} name="star" size={14} fill={i < r.rating ? 'currentColor' : 'none'} />)}
        </div>
        <span className="text-xs text-muted">{r.date}</span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted">"{r.quote}"</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
        <span className="font-bold">{r.name} <span className="font-normal text-muted">· {r.city}</span></span>
        {r.verified && <span className="rounded bg-[#e5efe6] px-1.5 py-0.5 text-xs font-bold text-moss">Verified purchase</span>}
        {!r.demo && !r.verified && <span className="rounded bg-sand px-1.5 py-0.5 text-xs font-bold text-muted">Your review</span>}
      </div>
      {onHelpful && (
        <button type="button" className="mt-2 text-xs font-bold text-clay hover:underline" onClick={onHelpful}>
          Helpful {typeof r.helpful === 'number' && r.helpful > 0 ? `(${r.helpful})` : ''}
        </button>
      )}
    </article>
  )
}

/** Derives an illustrative star distribution from the demo rating. */
function demoDistribution(rating: number): number[] {
  if (rating >= 4.8) return [78, 15, 5, 1, 1]
  if (rating >= 4.6) return [70, 20, 6, 2, 2]
  if (rating >= 4.4) return [62, 24, 9, 3, 2]
  return [55, 25, 12, 5, 3]
}

export function ProductPage({ p, actions, recentIds = [] }: { p: Product; actions: CardActions; recentIds?: string[] }) {
  usePageTitle(p.name)
  const [variant, setVariant] = useState(defaultVariant(p))
  const [qty, setQty] = useState(1)
  const [imageIdx, setImageIdx] = useState(0)
  const [sticky, setSticky] = useState(false)
  const purchase = useRef<HTMLDivElement>(null)
  const mattress = p.category === 'Mattresses'

  const images = p.images?.length
    ? p.images
    : [p.image, mattress ? hero : photos(0), mattress ? photos(0) : photos(4)].filter((src, i, arr) => arr.indexOf(src) === i)

  // Correct per-size price (uses table if available, otherwise flat step)
  const { price: salePrice, old: mrpPrice } = sizedPrice(p, variant.size)
  const thicknessExtra = variantExtra(p, variant)
  const finalPrice = salePrice + thicknessExtra
  const finalMRP   = mrpPrice  + thicknessExtra

  // Applicable active offers
  const applicableOffers = offersForProduct(p.id, p.category)

  // EMI state
  const [showEmi, setShowEmi] = useState(false)
  const [emiIdx, setEmiIdx] = useState(0)

  // Review state — locally submitted reviews plus demo catalogue content
  const [myReviews, addReview, bumpHelpful] = useProductReviews(p.id)
  const [reviewSort, setReviewSort] = useState('Most recent')
  const [reviewForm, setReviewForm] = useState({ name: '', city: '', rating: 5, quote: '' })
  const [reviewThanks, setReviewThanks] = useState('')

  // ── Review derivation ──────────────────────────────────────────────────────
  // Catalogue reviews are flagged as demo content; only locally submitted
  // reviews are treated as genuine shopper input.
  const demoReviews: ReviewItem[] = (p.reviewList?.length
    ? p.reviewList
    : testimonials.slice(0, 3).map(([name, city, quote]) => ({ name, city, quote, rating: 5, date: 'Recent' }))
  ).map(r => ({ ...r, demo: true }))

  const allReviews: ReviewItem[] = (() => {
    const merged = [...myReviews, ...demoReviews]
    if (reviewSort === 'Highest rated') return [...merged].sort((a, b) => b.rating - a.rating)
    if (reviewSort === 'Lowest rated') return [...merged].sort((a, b) => a.rating - b.rating)
    return merged // Most recent: submitted reviews first, then catalogue order
  })()

  const displayRating: number = (() => {
    if (!myReviews.length) return p.rating
    const mine = myReviews.reduce((sum, r) => sum + r.rating, 0)
    return (p.rating * p.reviews + mine) / (p.reviews + myReviews.length)
  })()

  const distribution: number[] = (() => {
    const dist = demoDistribution(p.rating)
    // Fold the shopper's own star ratings into the illustrative distribution
    myReviews.forEach(r => { dist[5 - Math.min(5, Math.max(1, r.rating))] += 4 })
    return dist
  })()

  useEffect(() => {
    const target = purchase.current
    const observer = new IntersectionObserver(([entry]) => setSticky(!entry.isIntersecting && entry.boundingClientRect.top < 0))
    if (target) observer.observe(target)
    return () => observer.disconnect()
  }, [])

  const specs = p.specs
    ? Object.entries(p.specs).map(([k, v]) => `${k}: ${v}`)
    : []

  return (
    <main className={`${shell} pb-20`}>
      <Crumbs current={p.name} parent={[p.category, pathFor(p.category)]} />

      <div className="grid items-start gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
        {/* Animated gallery */}
        <div>
          <div className="relative aspect-[1.2] w-full overflow-hidden rounded-2xl bg-sand">
            <AnimatePresence mode="wait">
              <motion.img
                key={images[imageIdx]}
                src={images[imageIdx]}
                alt={`${p.name} view ${imageIdx + 1}`}
                className="absolute inset-0 h-full w-full object-cover"
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3 }}
              />
            </AnimatePresence>
          </div>
          <div className="mt-3 flex flex-wrap gap-2" aria-label="Product gallery">
            {images.map((src, i) => (
              <motion.button
                key={src}
                className={`overflow-hidden rounded-lg border-2 ${i === imageIdx ? 'border-ink' : 'border-transparent'}`}
                aria-label={`Show image ${i + 1}`}
                aria-pressed={i === imageIdx}
                onClick={() => setImageIdx(i)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.15 }}
              >
                <Photo src={src} alt="" className="h-16 w-20 sm:h-18 sm:w-24" />
              </motion.button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="grid gap-4">
          <div>
            <p className={eyebrow}>{p.badge}</p>
            <h1 className={`${title} mt-1`}>{p.name}</h1>
            <p className="my-2 text-muted">{p.copy}</p>
            <Rating p={p} />
          </div>

          <div>
            {/* Animated price — re-mounts on size change to trigger the number change */}
            <motion.div key={`${variant.size}-${variant.thickness}`} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <strong className="font-display text-2xl font-extrabold">{money(finalPrice)}</strong>
                <s className="text-sm text-muted">{money(finalMRP)}</s>
                <span className="rounded bg-[#e5efe6] px-1.5 py-0.5 text-xs font-bold text-moss">
                  {Math.round((finalMRP - finalPrice) / finalMRP * 100)}% off
                </span>
              </div>
            </motion.div>
            <p className="mt-1 text-sm text-muted">Inclusive of taxes</p>
            <button
              className="mt-1 text-sm font-bold text-clay underline underline-offset-2"
              onClick={() => setShowEmi(v => !v)}
            >
              EMI from {money(emiMonthly(finalPrice, 6, 0))}/mo · View all EMI plans
            </button>
            {/* Applicable offer badges */}
            {applicableOffers.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {applicableOffers.map(o => (
                  <span key={o.id} className="rounded-full bg-[#e9dbcb] px-2.5 py-0.5 text-xs font-bold text-clay">
                    {o.badge}
                    {o.code ? ` · Code: ${o.code}` : ''}
                  </span>
                ))}
              </div>
            )}
          </div>

          <Choices label="Choose size" options={productSizes(p)} selected={variant.size} change={size => setVariant(v => ({ ...v, size }))} />

          {mattress && (
            <>
              <Choices
                label="Thickness"
                options={[p.thickness, p.thickness + 2]}
                selected={variant.thickness}
                change={thickness => setVariant(v => ({ ...v, thickness }))}
                format={v => `${v} inches`}
              />
              <Choices
                label="Firmness"
                options={[...new Set([p.firmness, 'Medium Firm', 'Firm'])]}
                selected={variant.firmness}
                change={firmness => setVariant(v => ({ ...v, firmness }))}
              />
            </>
          )}

          <div>
            <p className="mb-2 text-sm font-bold">Quantity</p>
            <Quantity qty={qty} onChange={setQty} />
          </div>

          <PinCheck />

          <div ref={purchase} className="grid grid-cols-[1fr_1fr_auto] gap-2">
            <button className={dark} onClick={() => actions.add(p, variant, qty)}>Add to cart</button>
            <button className={outline} onClick={() => { actions.add(p, variant, qty, false); window.location.hash = '/checkout' }}>Buy now</button>
            <motion.button
              aria-label={actions.wish.includes(p.id) ? 'Remove from wishlist' : 'Add to wishlist'}
              aria-pressed={actions.wish.includes(p.id)}
              className={`${iconBtn} border border-line bg-white text-clay`}
              onClick={() => actions.toggleWish(p.id)}
              whileTap={{ scale: 0.85 }}
              animate={actions.wish.includes(p.id) ? { scale: [1, 1.25, 1] } : {}}
              transition={{ duration: 0.3 }}
            >
              <Icon name="heart" fill={actions.wish.includes(p.id) ? 'currentColor' : 'none'} />
            </motion.button>
          </div>

          {/* EMI calculator panel */}
          <AnimatePresence>
            {showEmi && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="rounded-xl border border-line bg-white p-4">
                  <p className="mb-3 text-sm font-bold">EMI plans for {money(finalPrice)}</p>
                  <div className="grid gap-2">
                    {emiPlans.map((plan, i) => {
                      const monthly = emiMonthly(finalPrice, plan.months, plan.rate)
                      return (
                        <button
                          key={plan.months}
                          type="button"
                          onClick={() => setEmiIdx(i)}
                          className={`flex items-center justify-between rounded-lg border px-3 py-2.5 text-sm text-left transition-colors ${i === emiIdx ? 'border-ink bg-ink text-white' : 'border-line hover:bg-sand'}`}
                        >
                          <span className="font-bold">{plan.label}</span>
                          <span className="font-display font-extrabold">{money(monthly)}/mo</span>
                        </button>
                      )
                    })}
                  </div>
                  <p className="mt-3 text-xs text-muted">EMI availability depends on your bank and card type. These are illustrative estimates.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Trust badges */}
          <div className="grid grid-cols-2 gap-2 rounded-xl bg-sand p-4">
            {[['truck', 'Free delivery', '19,000+ PIN codes'], ['rotate', '100-night trial', 'Risk-free sleep'], ['shield', '10-year warranty', 'Lasting comfort'], ['check', 'Safe materials', 'Certified quality']].map(([icon, label, copy]) => (
              <div key={label} className="flex items-center gap-2 text-xs">
                <span className="text-moss"><Icon name={icon} size={15} /></span>
                <span><b>{label}</b><br /><span className="text-muted">{copy}</span></span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Product overview */}
      <div className="mt-9 grid gap-6 rounded-2xl bg-sand p-5 sm:grid-cols-2 sm:p-8">
        <div>
          <p className={eyebrow}>Product overview</p>
          <h2 className="mt-2 font-display text-2xl font-extrabold">Designed for everyday comfort</h2>
          <p className="mt-2 text-muted">{p.copy}</p>
          <ul className="mt-4 grid gap-3">
            {(p.highlights || (mattress ? ['Breathable quilted cover', `${p.material} comfort layer`, 'Stable support and reinforced edge feel'] : [`Crafted with ${p.material.toLowerCase()}`, 'Designed for everyday use'])).map(item => (
              <li className="flex items-center gap-2 text-sm" key={item}>
                <span className="text-moss"><Icon name="check" size={18} /></span>{item}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid content-center gap-2">
          {(mattress
            ? ['01  ·  Breathable cover', `02  ·  ${p.material} comfort layer`, '03  ·  Support core']
            : specs.length ? specs.slice(0, 3) : [`Material: ${p.material}`, `Selected size: ${variant.size}`]
          ).map((t, i) => (
            <div key={t} className={`rounded-lg p-3 text-sm font-bold ${i === 1 ? 'bg-[#dfc5b2]' : 'bg-white'}`}>{t}</div>
          ))}
        </div>
      </div>

      {/* Specifications accordion */}
      <section className="mt-10">
        <h2 className={`${title} mb-4`}>The details</h2>
        <Accordions entries={[
          ['Specifications, dimensions and materials', `${variant.size}${mattress ? ` · ${variant.thickness} inches · ${variant.firmness}. Nominal dimensions: ${({ Single: '72 × 36', Double: '75 × 48', Queen: '78 × 60', King: '78 × 72' } as Record<string, string>)[variant.size] || '—'} inches` : ''}. Main material: ${p.material}.`] as [string, string],
          ...(mattress ? [
            ['Comfort and firmness guide', `${variant.firmness} feel. ${p.type} construction is designed to balance pressure relief and support and is a good starting point for ${p.sleep.toLowerCase() || 'combination'} sleepers.`] as [string, string],
            ['Construction and comfort technology', `A breathable cover sits over a ${p.material.toLowerCase()} layer and a stable support core for a balanced feel throughout the night.`] as [string, string],
          ] : []),
          ...(p.specs ? Object.entries(p.specs).map(([k, v]) => [k, v] as [string, string]) : []),
          ['Warranty and trial', mattress ? `${faq[2][1]} ${faq[0][1]}` : 'Contact support for warranty coverage for this item.'] as [string, string],
          ['Delivery and returns', faq[3][1]] as [string, string],
        ]} />
      </section>

      {/* Delivery estimate */}
      <div className="mt-6 rounded-xl border border-line bg-white p-5">
        <div className="flex items-center gap-2 text-sm">
          <span className="text-moss"><Icon name="truck" size={19} /></span>
          <span>Estimated delivery by <b>{delivery(4)}</b> for most PIN codes · Free standard delivery</span>
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-10">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className={`${title}`}>Customer reviews</h2>
          <div className="flex items-center gap-2 rounded-xl bg-sand px-4 py-2">
            <span className="text-clay"><Icon name="star" size={18} fill="currentColor" /></span>
            <span className="font-display text-xl font-extrabold">{displayRating.toFixed(1)}</span>
            <span className="text-sm text-muted">({p.reviews.toLocaleString('en-IN')}{myReviews.length ? ` + ${myReviews.length} yours` : ''})</span>
          </div>
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-[280px_1fr]">
          {/* Rating summary + distribution */}
          <div className="rounded-xl border border-line bg-white p-5">
            <p className="text-sm font-bold">Rating breakdown</p>
            <p className="mt-1 text-xs text-muted">Illustrative distribution — demo data{myReviews.length ? ', updated with your submitted reviews' : ''}.</p>
            <div className="mt-4 grid gap-2">
              {[5, 4, 3, 2, 1].map(star => (
                <div key={star} className="flex items-center gap-2 text-sm">
                  <span className="w-10 shrink-0 text-muted">{star} ★</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-sand">
                    <motion.div
                      className="h-full rounded-full bg-clay"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${distribution[5 - star]}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                  <span className="w-9 shrink-0 text-right text-xs text-muted">{distribution[5 - star]}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Submission form */}
          <form
            className="grid gap-3 rounded-xl border border-line bg-white p-5"
            onSubmit={e => {
              e.preventDefault()
              addReview({
                name: reviewForm.name.trim() || 'Restwell shopper',
                city: reviewForm.city.trim() || 'India',
                quote: reviewForm.quote.trim(),
                rating: reviewForm.rating,
                date: new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }),
                verified: false,
                demo: false,
                id: `local-${Date.now()}`,
              })
              setReviewForm({ name: '', city: '', rating: 5, quote: '' })
              setReviewThanks('Thanks — your review is saved locally for this demo session.')
            }}
          >
            <h3 className="font-display text-lg font-extrabold">Write a review</h3>
            <p className="text-xs text-muted">Submissions stay in your browser; nothing is sent to a server in this prototype.</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-bold">
                Your name
                <input
                  className="min-h-11 rounded-lg border border-line bg-white px-3 py-2 text-sm font-normal text-ink"
                  value={reviewForm.name}
                  onChange={e => setReviewForm(f => ({ ...f, name: e.target.value }))}
                />
              </label>
              <label className="grid gap-1.5 text-sm font-bold">
                Your city
                <input
                  className="min-h-11 rounded-lg border border-line bg-white px-3 py-2 text-sm font-normal text-ink"
                  value={reviewForm.city}
                  onChange={e => setReviewForm(f => ({ ...f, city: e.target.value }))}
                />
              </label>
            </div>
            <fieldset>
              <legend className="mb-2 text-sm font-bold">Your rating</legend>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star} type="button"
                    aria-label={`Rate ${star} star${star === 1 ? '' : 's'}`}
                    aria-pressed={reviewForm.rating === star}
                    className={`cursor-pointer rounded p-1 ${reviewForm.rating >= star ? 'text-clay' : 'text-muted'}`}
                    onClick={() => setReviewForm(f => ({ ...f, rating: star }))}
                  >
                    <Icon name="star" size={22} fill={reviewForm.rating >= star ? 'currentColor' : 'none'} />
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="grid gap-1.5 text-sm font-bold">
              Your review
              <textarea
                required minLength={10}
                className="min-h-24 rounded-lg border border-line bg-white px-3 py-2 text-sm font-normal text-ink"
                value={reviewForm.quote}
                onChange={e => setReviewForm(f => ({ ...f, quote: e.target.value }))}
              />
            </label>
            <button className={dark}>Submit review</button>
            {reviewThanks && <p role="status" className="text-sm text-moss">{reviewThanks}</p>}
          </form>
        </div>

        {/* Review list with sorting */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-bold">
            {allReviews.length} review{allReviews.length === 1 ? '' : 's'} shown
            <span className="ml-2 font-normal text-muted">Catalogue reviews are labelled demo content.</span>
          </p>
          <label className="flex items-center gap-2 text-sm font-bold">
            Sort by
            <select
              className="min-h-11 rounded-lg border border-line bg-white px-3 py-2 text-sm font-normal text-ink"
              value={reviewSort}
              onChange={e => setReviewSort(e.target.value)}
            >
              {['Most recent', 'Highest rated', 'Lowest rated'].map(s => <option key={s}>{s}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {allReviews.map((r, i) => (
            <Review key={`${r.name}-${r.date}-${i}`} r={r} onHelpful={!r.demo && r.id ? () => bumpHelpful(r.id!) : undefined} />
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-10">
        <h2 className={`${title} mb-4`}>Frequently asked questions</h2>
        <Accordions entries={faq.slice(0, 6)} />
      </section>

      {/* Related products */}
      <section className="mt-10">
        <SectionHeading tag="You might also like" heading="Similar products" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
          {products.filter(x => x.id !== p.id && (mattress ? x.category === p.category : x.category !== 'Mattresses')).slice(0, 3).map(x => (
            <ProductCard p={x} actions={actions} key={x.id} compact />
          ))}
        </div>
      </section>

      {/* Recently viewed */}
      {recentIds.filter(id => id !== p.id).length > 0 && (
        <section className="mt-10">
          <SectionHeading tag="Your history" heading="Recently viewed" />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
            {products.filter(x => recentIds.includes(x.id) && x.id !== p.id).slice(0, 4).map(x => (
              <ProductCard p={x} actions={actions} key={x.id} compact />
            ))}
          </div>
        </section>
      )}

      {/* Sticky ATC */}
      {sticky && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-paper shadow-lg"
          initial={{ y: 60 }} animate={{ y: 0 }} transition={{ duration: 0.25 }}
        >
          <div className={`${shell} flex items-center justify-between gap-2 py-2.5`}>
            <div>
              <b className="hidden sm:block">{p.name}</b>
              <p className="text-sm font-bold">{money(finalPrice)} <span className="font-normal text-muted">· {variant.size}</span></p>
            </div>
            <button className={dark} onClick={() => actions.add(p, variant, qty)}>
              Add to cart <Icon name="bag" size={17} />
            </button>
          </div>
        </motion.div>
      )}
    </main>
  )
}
