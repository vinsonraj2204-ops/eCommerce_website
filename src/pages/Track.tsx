import { useState } from 'react'
import { shell, dark, outline, eyebrow, title, money, Icon, Link, Crumbs } from '../components/primitives'
import { catalogue, delivery } from '../data/products'
import { usePageTitle } from '../hooks/usePageTitle'
import type { Order } from '../types'

const trackingSteps = ['Order confirmed', 'Processing', 'Shipped', 'Out for delivery', 'Delivered']

const sampleOrder: Order = {
  id: 'RW-DEMO',
  lines: [],
  total: 8499,
  step: 2,
  date: new Date().toLocaleDateString('en-IN'),
  email: '',
  estimate: delivery(2),
}

export function Track({ orderId, orders, confirmation = false }: { orderId: string; orders: Order[]; confirmation?: boolean }) {
  usePageTitle(confirmation ? 'Order Confirmed' : 'Track Order')
  const [entry, setEntry] = useState(orderId)
  const [id, setId] = useState(orderId)
  const order = [...orders, sampleOrder].find(o => o.id === id)

  return (
    <main className={`${shell} pb-14`}>
      <Crumbs current={confirmation ? 'Order confirmation' : 'Order tracking'} />
      <div className="mx-auto mt-4 max-w-2xl rounded-xl border border-line bg-white p-5 sm:p-8">
        <p className={eyebrow}>{confirmation ? 'Checkout · Step 6 of 6' : 'From our door to yours'}</p>
        <h1 className={`${title} mt-2`}>
          {confirmation && order ? 'Your demo order is confirmed' : 'Track your order'}
        </h1>

        {confirmation && order
          ? <p className="mt-3 text-muted">Thank you for trying Restwell. No payment was taken and nothing will ship — this is a frontend prototype.</p>
          : (
            <form className="my-4 grid gap-2" onSubmit={e => { e.preventDefault(); setId(entry.trim().toUpperCase()) }}>
              <label className="text-sm font-bold" htmlFor="track-id">Order number</label>
              <div className="flex gap-2">
                <input required id="track-id" className="min-h-11 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink" value={entry} onChange={e => setEntry(e.target.value)} placeholder="Try RW-DEMO" />
                <button className={dark}>Track</button>
              </div>
              <button type="button" className="inline-flex min-h-11 w-fit items-center gap-2 text-sm font-bold hover:underline underline-offset-4" onClick={() => { setEntry('RW-DEMO'); setId('RW-DEMO') }}>
                View a sample timeline
              </button>
            </form>
          )
        }

        {order
          ? (
            <div className="mt-5 rounded-xl bg-sand p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-display font-extrabold">{order.id}</p>
                <p className="text-sm text-muted">{money(order.total)}</p>
              </div>
              <p className="mt-1 text-sm text-muted">Estimated delivery: {order.estimate} (demo)</p>
              <ol className="mt-6 grid gap-0">
                {trackingSteps.map((label, i) => (
                  <li key={label} aria-current={i === order.step ? 'step' : undefined} className="relative flex min-h-12 items-start gap-3 text-sm">
                    {i < trackingSteps.length - 1 && (
                      <span aria-hidden="true" className="absolute top-6 bottom-0 left-[13px] w-px bg-ink/25" />
                    )}
                    <span className={`z-0 grid size-7 shrink-0 place-items-center rounded-full border ${i <= order.step ? 'border-ink bg-ink text-white' : 'border-ink/35 bg-paper text-muted'}`}>
                      {i < order.step ? <Icon name="check" size={15} /> : i + 1}
                    </span>
                    <span className={`pt-1 ${i === order.step ? 'font-bold' : 'text-muted'}`}>
                      {label}
                      {i === order.step && <span className="ml-2 text-clay">· Current status</span>}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )
          : id && (
            <p role="status" className="mt-4 text-sm text-clay">
              Order not found in this session. Check your number or try RW-DEMO.
            </p>
          )
        }

        {confirmation && order && (
          <div className="mt-5 flex flex-wrap gap-2">
            <Link to={`/track/${order.id}`} className={dark}>Track this order</Link>
            <Link to={catalogue} className={outline}>Continue shopping</Link>
          </div>
        )}
      </div>
    </main>
  )
}
