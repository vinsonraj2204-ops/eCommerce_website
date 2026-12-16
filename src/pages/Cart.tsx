import { useState } from 'react'
import { shell, dark, outline, textLink, field, title, money, Icon, Link, Photo, Crumbs, Empty, Quantity } from '../components/primitives'
import { findProduct, productPath, catalogue } from '../data/products'
import { totals, couponRate } from '../data/pricing'
import { usePageTitle } from '../hooks/usePageTitle'
import type { Line, CartActions } from '../types'




export function Summary({ lines, coupon, shipping = 0, children }: { lines: Line[]; coupon: string; shipping?: number; children?: React.ReactNode }) {
  const sums = totals(lines, coupon, shipping)
  return (
    <aside className="rounded-xl border border-line bg-white p-5">
      <h2 className="font-display text-lg font-extrabold">Order summary</h2>
      <dl className="mt-4 grid gap-3 text-sm">
        <div className="flex justify-between"><dt>Subtotal ({lines.reduce((n, l) => n + l.qty, 0)} items)</dt><dd>{money(sums.sub)}</dd></div>
        <div className="flex justify-between"><dt>Delivery</dt><dd>{shipping ? money(shipping) : <span className="text-moss font-bold">Free</span>}</dd></div>
        {sums.couponAmount > 0 && <div className="flex justify-between text-moss"><dt>Coupon ({coupon})</dt><dd>−{money(sums.couponAmount)}</dd></div>}
        <div className="flex justify-between border-t border-line pt-3 text-base font-bold"><dt>Total</dt><dd>{money(sums.total)}</dd></div>
        <div className="flex justify-between rounded-lg bg-[#e5efe6] px-3 py-2 font-bold text-moss">
          <dt>Total savings</dt><dd>{money(sums.saved)}</dd>
        </div>
      </dl>
      {children}
    </aside>
  )
}

function CartLine({ line, actions, saved = false }: { line: Line; actions: CartActions; saved?: boolean }) {
  const p = findProduct(line.id)!
  if (!p) return null
  return (
    <article className="grid grid-cols-[75px_1fr] gap-3 rounded-xl border border-line bg-white p-3 sm:grid-cols-[100px_1fr] sm:p-4">
      <Link to={productPath(p.id)}>
        <Photo src={p.image} alt={p.name} className="aspect-square w-full rounded-lg" />
      </Link>
      <div className="min-w-0">
        <Link to={productPath(p.id)} className="inline-flex min-h-11 items-center font-display font-extrabold hover:underline">{p.name}</Link>
        <p className="text-sm text-muted">{line.size}{line.thickness ? ` · ${line.thickness}" · ${line.firmness}` : ''}</p>
        <p className="mt-1 text-sm font-bold">
          {money(line.unit * line.qty)} <s className="ml-1 font-normal text-muted">{money(line.original * line.qty)}</s>
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-x-3">
          {saved
            ? <button className={textLink} onClick={() => actions.restore(line)}>Move to cart</button>
            : (
              <>
                <Quantity qty={line.qty} onChange={qty => actions.changeQty(line.key, qty)} />
                <button className={textLink} onClick={() => actions.remove(line.key)}>Remove</button>
                <button className={`${textLink} text-clay`} onClick={() => actions.save(line)}>Save for later</button>
              </>
            )
          }
        </div>
      </div>
    </article>
  )
}

export function CartPage({ lines, saved, coupon, setCoupon, actions }: {
  lines: Line[]
  saved: Line[]
  coupon: string
  setCoupon: (code: string) => void
  actions: CartActions
}) {
  const [entry, setEntry] = useState(coupon)
  const [message, setMessage] = useState('')
  usePageTitle('Your Cart')

  return (
    <main className={`${shell} pb-14`}>
      <Crumbs current="Shopping cart" />
      <h1 className={`${title} mt-2 mb-5`}>Your shopping cart</h1>

      {lines.length
        ? (
          <div className="grid items-start gap-5 lg:grid-cols-[1.55fr_1fr]">
            <div className="grid gap-3">
              {lines.map(line => <CartLine key={line.key} line={line} actions={actions} />)}
            </div>
            <div className="grid gap-4">
              <Summary lines={lines} coupon={coupon}>
                <Link to="/checkout" className={`${dark} mt-4 w-full`}>
                  Proceed to checkout <Icon name="arrow" size={17} />
                </Link>
              </Summary>
              <div className="grid gap-4 rounded-xl border border-line bg-white p-4">
                <form onSubmit={e => {
                  e.preventDefault()
                  const value = entry.trim().toUpperCase()
                  if (couponRate(value)) { setCoupon(value); setMessage('Coupon applied successfully.') }
                  else setMessage("That coupon isn\u2019t valid. Try REST10 or SLEEP20.")
                }}>
                  <label htmlFor="coupon" className="mb-2 block text-sm font-bold">Coupon code</label>
                  <div className="flex gap-2">
                    <input id="coupon" className={field} value={entry} placeholder="Try REST10 or SLEEP20" onChange={e => setEntry(e.target.value)} />
                    <button className={outline}>Apply</button>
                  </div>
                  {message && <p className="mt-2 text-sm" role="status">{message}</p>}
                  {coupon && (
                    <button type="button" className={textLink} onClick={() => { setCoupon(''); setEntry(''); setMessage('Coupon removed.') }}>
                      Remove coupon
                    </button>
                  )}
                </form>
                {/* PIN check inline */}
                <div className="border-t border-line pt-4">
                  <p className="mb-1 text-sm font-bold">Delivery estimate</p>
                  <p className="text-sm text-muted">Enter your PIN code at checkout for a precise estimate.</p>
                </div>
              </div>

              {/* Perks reminder */}
              <div className="rounded-xl bg-sand p-4 text-sm">
                {[['truck', 'Free delivery on this order'], ['shield', '10-year warranty on mattresses'], ['rotate', 'Easy returns within 100 nights']].map(([icon, copy]) => (
                  <div key={copy} className="flex items-center gap-2 py-1">
                    <span className="text-moss"><Icon name={icon} size={16} /></span>{copy}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )
        : (
          <Empty title="Your cart is empty" copy="Find the right fit for a more restful night." action={<Link to={catalogue} className={dark}>Shop mattresses</Link>} />
        )
      }

      {!!saved.length && (
        <section className="mt-7">
          <h2 className="mb-3 font-display text-xl font-extrabold">Saved for later</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {saved.map(line => <CartLine key={line.key} line={line} actions={actions} saved />)}
          </div>
        </section>
      )}
    </main>
  )
}

import React from 'react'
