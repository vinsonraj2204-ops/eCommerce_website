import { useEffect, useRef, useState, type ReactNode } from 'react'

import { shell, dark, outline, textLink, iconBtn, money, Icon, Photo, Link, Logo, SectionHeading, Crumbs, Empty, Quantity, Choices, Accordions, PinCheck } from './components/primitives'
import { Modal } from './components/Modal'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { ProductCard, Price, Rating } from './components/ProductCard'
import { motion, AnimatePresence, PageTransition } from './components/motion'

import { Home } from './pages/Home'
import { Catalog } from './pages/Catalog'
import { ProductPage } from './pages/ProductPage'
import { CartPage, Summary } from './pages/Cart'
import { Checkout } from './pages/Checkout'
import { Login } from './pages/Auth'
import { Account } from './pages/Account'
import { Track } from './pages/Track'
import { Support } from './pages/Support'
import { FAQ } from './pages/FAQ'
import { Quiz } from './pages/Quiz'
import { Guide } from './pages/Guide'
import { OffersPage } from './pages/Offers'

import { useLocalStorage } from './hooks/useLocalStorage'
import { useRecentlyViewed } from './hooks/useRecentlyViewed'

import { products, findProduct, productSizes, pathFor, productPath, catalogue, delivery } from './data/products'
import { totals, couponRate } from './data/pricing'
import type { Product, Variant, Line, Order, Customer, Address, Ticket, CardActions, CartActions, Overlay } from './types'

// ── Helpers ────────────────────────────────────────────────────────────────────
const defaultVariant = (p: Product): Variant => ({ size: productSizes(p)[0], thickness: p.thickness, firmness: p.firmness })
const variantExtra = (p: Product, v: Variant) =>
  productSizes(p).indexOf(v.size) * (p.category === 'Mattresses' ? 1500 : 350) + Math.max(0, v.thickness - p.thickness) * 450

function mergeLine(lines: Line[], line: Line): Line[] {
  const existing = lines.find(item => item.key === line.key)
  return existing
    ? lines.map(item => item.key === line.key ? { ...item, qty: Math.min(10, item.qty + line.qty) } : item)
    : [...lines, line]
}

function getRoute() {
  return window.location.hash.slice(1).split('#')[0] || '/'
}

// ── Search overlay ─────────────────────────────────────────────────────────────
function Search() {
  const [query, setQuery] = useState('')
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const matches = products.filter(p =>
    terms.every(t => `${p.name} ${p.type} ${p.copy} ${p.category} ${p.material} ${p.firmness}`.toLowerCase().includes(t))
  )
  return (
    <>
      <label className="grid gap-2 text-sm font-bold">
        Search the shop
        <input autoFocus type="search" placeholder='Try "orthopedic" or "pillows"'
          className="min-h-11 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink"
          value={query} onChange={e => setQuery(e.target.value)} />
      </label>
      <p className="mt-4 mb-2 text-sm font-bold" role="status">
        {terms.length ? `${matches.length} matching products` : 'Popular products'}
      </p>
      {matches.length
        ? (
          <div className="divide-y divide-line">
            {matches.slice(0, terms.length ? 7 : 4).map(p => (
              <Link key={p.id} to={productPath(p.id)} className="flex items-center gap-3 py-2 hover:underline">
                <Photo src={p.image} alt="" className="size-12 shrink-0 rounded-lg" />
                <span className="min-w-0 flex-1 text-sm font-bold">{p.name}</span>
                <span className="shrink-0 text-sm">{money(p.price)}</span>
              </Link>
            ))}
          </div>
        )
        : <p className="text-sm text-muted">Try a broader term, or <Link to="/shop/All" className={textLink}>browse all products</Link>.</p>
      }
    </>
  )
}

// ── Cart line (for cart drawer) ────────────────────────────────────────────────
function CartLineDrawer({ line, actions }: { line: Line; actions: CartActions }) {
  const p = findProduct(line.id)
  if (!p) return null
  return (
    <article className="grid grid-cols-[64px_1fr] gap-3 rounded-xl border border-line bg-white p-3">
      <Link to={productPath(p.id)}>
        <Photo src={p.image} alt={p.name} className="aspect-square w-full rounded-lg" />
      </Link>
      <div className="min-w-0">
        <Link to={productPath(p.id)} className="inline-flex font-display text-sm font-extrabold hover:underline">{p.name}</Link>
        <p className="text-xs text-muted">{line.size}{line.thickness ? ` · ${line.thickness}"` : ''}</p>
        <div className="mt-1.5 flex items-center justify-between gap-2">
          <Quantity qty={line.qty} onChange={qty => actions.changeQty(line.key, qty)} />
          <span className="text-sm font-bold">{money(line.unit * line.qty)}</span>
        </div>
        <button className="mt-1 text-xs text-muted underline" onClick={() => actions.remove(line.key)}>Remove</button>
      </div>
    </article>
  )
}

// ── Compare bar ────────────────────────────────────────────────────────────────
function CompareModal({ compare, close }: { compare: string[]; close: () => void }) {
  return (
    <Modal title="Compare products" close={close}>
      <div className="grid gap-3 sm:grid-cols-3">
        {compare.map(id => {
          const p = findProduct(id)
          if (!p) return null
          return (
            <div key={id} className="overflow-hidden rounded-lg border border-line bg-white">
              <Photo className="aspect-[1.4] w-full" src={p.image} alt={p.name} />
              <div className="grid gap-2 p-3 text-sm">
                <h3 className="font-display font-bold">{p.name}</h3>
                <Price p={p} />
                <p>{p.material}</p>
                {p.thickness > 0 && <p>{p.thickness}″ · {p.firmness}</p>}
                <Rating p={p} />
                <Link to={productPath(id)} className={textLink}>View details <Icon name="arrow" size={15} /></Link>
              </div>
            </div>
          )
        })}
      </div>
    </Modal>
  )
}

// ── Wishlist page (inline) ─────────────────────────────────────────────────────
function Wishlist({ wish, actions }: { wish: string[]; actions: CardActions }) {
  return (
    <main className={`${shell} pb-14`}>
      <Crumbs current="Wishlist" />
      <h1 className="font-display text-3xl font-extrabold tracking-[-.045em] sm:text-[40px] sm:leading-[1.14] mt-2 mb-4">Your wishlist</h1>
      {wish.length
        ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {products.filter(p => wish.includes(p.id)).map(p => <ProductCard p={p} key={p.id} actions={actions} />)}
          </div>
        )
        : (
          <Empty
            title="Save something you love"
            copy="Tap the heart on any product to add it to your wishlist for this session."
            action={<Link to={catalogue} className={dark}>Explore mattresses</Link>}
          />
        )
      }
    </main>
  )
}

// ── Main App ───────────────────────────────────────────────────────────────────
export default function App() {
  const [route, setRoute] = useState(getRoute)
  const [overlay, setOverlay] = useState<Overlay | null>(null)
  const [quick, setQuick] = useState('')

  // Persisted state via localStorage
  const [wish, setWish] = useLocalStorage<string[]>('rw:wish', [])
  const [compare, setCompare] = useLocalStorage<string[]>('rw:compare', [])
  const [lines, setLines] = useLocalStorage<Line[]>('rw:cart', [])
  const [saved, setSaved] = useLocalStorage<Line[]>('rw:saved', [])
  const [coupon, setCoupon] = useLocalStorage<string>('rw:coupon', '')
  const [customer, setCustomer] = useLocalStorage<Customer | null>('rw:customer', null)
  const [addresses, setAddresses] = useLocalStorage<Address[]>('rw:addresses', [])
  const [orders, setOrders] = useLocalStorage<Order[]>('rw:orders', [])
  const [tickets, setTickets] = useLocalStorage<Ticket[]>('rw:tickets', [])

  const main = useRef<HTMLDivElement>(null)

  // Recently viewed tracking
  const [recentIds, pushRecent] = useRecentlyViewed()

  useEffect(() => {
    const change = () => {
      const next = getRoute()
      setRoute(next)
      setOverlay(null)
      const anchor = window.location.hash.slice(1).split('#')[1]
      requestAnimationFrame(() => {
        if (anchor) document.getElementById(anchor)?.scrollIntoView({ block: 'start' })
        else { window.scrollTo(0, 0); main.current?.focus({ preventScroll: true }) }
      })
    }
    window.addEventListener('hashchange', change)
    const anchor = window.location.hash.slice(1).split('#')[1]
    if (anchor) requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView({ block: 'start' }))
    return () => window.removeEventListener('hashchange', change)
  }, [])

  const cartActions: CartActions = {
    changeQty: (key, qty) => setLines(prev => prev.map(line => line.key === key ? { ...line, qty } : line)),
    remove: key => setLines(prev => prev.filter(line => line.key !== key)),
    save: line => {
      setSaved(prev => mergeLine(prev, line))
      setLines(prev => prev.filter(item => item.key !== line.key))
    },
    restore: line => {
      setLines(prev => mergeLine(prev, line))
      setSaved(prev => prev.filter(item => item.key !== line.key))
    },
  }

  const cardActions: CardActions = {
    wish,
    toggleWish: id => setWish(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]),
    quick: id => { setQuick(id); setOverlay('quick') },
    add: (p, v = defaultVariant(p), qty = 1, show = true) => {
      const extra = variantExtra(p, v)
      const key = `${p.id}:${v.size}:${v.thickness}:${v.firmness}`
      setLines(prev => mergeLine(prev, { ...v, key, id: p.id, qty, unit: p.price + extra, original: p.old + extra }))
      if (show) setOverlay('cart')
    },
    compare,
    toggleCompare: id => setCompare(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : prev.length < 3 ? [...prev, id] : [...prev.slice(1), id]
    ),
  }

  const count = lines.reduce((n, line) => n + line.qty, 0)

  const complete = (email: string, shipping: number, estimate: string) => {
    const id = `RW-${String(10001 + orders.length)}`
    setOrders(prev => [{
      id, lines: [...lines], step: 0,
      date: new Date().toLocaleDateString('en-IN'),
      total: totals(lines, coupon, shipping).total,
      email, estimate,
    }, ...prev])
    setLines([])
    setCoupon('')
    window.location.hash = `/confirmation/${id}`
  }

  const addTicket = (topic: string, message: string) => {
    const id = `CARE-${1001 + tickets.length}`
    setTickets(prev => [{ id, topic, message }, ...prev])
    return id
  }

  const parts = route.split('/')
  let detail = parts[2] || ''
  try { detail = decodeURIComponent(detail) } catch { /* malformed URL segment */ }
  const product = findProduct(detail)
  const quickProduct = findProduct(quick)

  let page: ReactNode
  switch (parts[1]) {
    case '':
      page = <main><Home actions={cardActions} /></main>
      break
    case 'shop':
      // Dedicated Offers page for /shop/Offers
      if (detail === 'Offers') {
        page = <OffersPage key="offers" actions={cardActions} />
      } else {
        page = <Catalog key={detail} name={detail || 'All'} actions={cardActions} />
      }
      break
    case 'product':
      if (product) {
        // Track recently viewed
        pushRecent(product.id)
        page = <ProductPage p={product} key={product.id} actions={cardActions} recentIds={recentIds} />
      }
      break
    case 'guide':
      page = <Guide id={detail} />
      break
    case 'quiz':
      page = <Quiz actions={cardActions} />
      break
    case 'faq':
      page = <FAQ />
      break
    case 'cart':
      page = <CartPage lines={lines} saved={saved} coupon={coupon} setCoupon={setCoupon} actions={cartActions} />
      break
    case 'checkout':
      page = <Checkout lines={lines} coupon={coupon} customer={customer} addresses={addresses} complete={complete} />
      break
    case 'login':
      page = <Login signIn={person => { setCustomer(person); window.location.hash = '/account' }} />
      break
    case 'account':
      page = (
        <Account
          key={detail}
          section={detail}
          customer={customer}
          setCustomer={setCustomer}
          addresses={addresses}
          setAddresses={setAddresses}
          orders={orders}
          tickets={tickets}
          signOut={() => { setCustomer(null); window.location.hash = '/login' }}
        />
      )
      break
    case 'support':
      page = <Support section={detail} key={detail} addTicket={addTicket} />
      break
    case 'track':
    case 'confirmation':
      page = <Track orderId={detail} key={route} orders={orders} confirmation={parts[1] === 'confirmation'} />
      break
    case 'wishlist':
      page = <Wishlist wish={wish} actions={cardActions} />
      break
    default:
      page = undefined
  }

  const isShopRoute = parts[1] === 'shop'

  return (
    <>
      <a href="#store-content" className="sr-only z-50 bg-white p-3 text-sm font-bold focus:not-sr-only focus:absolute"
        onClick={e => { e.preventDefault(); main.current?.focus() }}>
        Skip to content
      </a>

      <Header key={route} open={setOverlay} count={count} wished={wish.length} customer={customer} />

      <div id="store-content" tabIndex={-1} ref={main} className="min-h-[50vh] focus:outline-none">
        <AnimatePresence mode="wait" initial={false}>
          <PageTransition key={route}>
            {page ?? (
              <main className={`${shell} py-12`}>
                <Empty
                  title="We couldn't find that page"
                  copy="Try browsing the Restwell collection."
                  action={<Link to="/shop/All" className={dark}>Browse the shop</Link>}
                />
              </main>
            )}
          </PageTransition>
        </AnimatePresence>
      </div>

      <Footer />

      {/* Compare bar */}
      {compare.length > 0 && isShopRoute && !overlay && (
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-paper shadow-lg">
          <div className={`${shell} flex flex-wrap items-center justify-between gap-1 py-2`}>
            <span className="text-sm font-bold">{compare.length} of 3 selected to compare</span>
            <div className="flex gap-2">
              <button className={outline} onClick={() => setCompare([])}>Clear</button>
              <button className={dark} onClick={() => setOverlay('compare')}>Compare products</button>
            </div>
          </div>
        </div>
      )}

      {/* Overlays — wrapped so drawers and dialogs animate out on close */}
      <AnimatePresence>
      {overlay === 'search' && (
        <Modal key="search" title="Search Restwell" close={() => setOverlay(null)}>
          <Search />
        </Modal>
      )}

      {overlay === 'menu' && (
        <Modal key="menu" title="Explore Restwell" side close={() => setOverlay(null)}>
          <nav className="grid gap-1" aria-label="Mobile main navigation">
            {[
              ['Mattresses', '/shop/Mattresses'],
              ['Beds', '/shop/Beds'],
              ['Pillows', '/shop/Pillows'],
              ['Furniture', '/shop/Furniture'],
              ['Accessories', '/shop/Accessories'],
              ['Offers', '/shop/Offers'],
              ['Mattress finder', '/quiz'],
              ['FAQ', '/faq'],
              ['Account', customer ? '/account' : '/login'],
              ['Track order', '/track'],
              ['Support', '/support'],
            ].map(([label, to]) => (
              <Link key={label} to={to} className={`${textLink} w-full border-b border-line py-1`}>
                {label} <Icon name="arrow" size={15} />
              </Link>
            ))}
          </nav>
        </Modal>
      )}

      {overlay === 'cart' && (
        <Modal key="cart" title={`Your cart (${count})`} side close={() => setOverlay(null)}>
          {lines.length
            ? (
              <div className="grid gap-3">
                {lines.map(line => <CartLineDrawer key={line.key} line={line} actions={cartActions} />)}
                <Summary lines={lines} coupon={coupon}>
                  <div className="mt-4 grid gap-2">
                    <Link to="/checkout" className={dark}>Checkout <Icon name="arrow" size={16} /></Link>
                    <Link to="/cart" className={outline}>View full cart</Link>
                  </div>
                </Summary>
              </div>
            )
            : (
              <Empty
                title="Your cart is empty"
                copy="Add your favourite sleep essentials to get started."
                action={<Link to={catalogue} className={dark}>Shop mattresses</Link>}
              />
            )
          }
        </Modal>
      )}

      {overlay === 'quick' && quickProduct && (
        <Modal key="quick" title="Quick view" close={() => setOverlay(null)}>
          <div className="grid items-start gap-4 sm:grid-cols-2">
            <Photo src={quickProduct.image} alt={quickProduct.name} className="aspect-square w-full rounded-xl" />
            <div className="grid gap-2">
              <h3 className="font-display text-lg font-extrabold">{quickProduct.name}</h3>
              <Rating p={quickProduct} />
              <p className="text-sm text-muted">{quickProduct.copy}</p>
              <Price p={quickProduct} />
              <p className="text-sm text-muted">Default size: {productSizes(quickProduct)[0]}</p>
              <button className={dark} onClick={() => cardActions.add(quickProduct)}>Add to cart</button>
              <Link to={productPath(quickProduct.id)} className={outline}>View details and sizes</Link>
            </div>
          </div>
        </Modal>
      )}

      {overlay === 'compare' && (
        <CompareModal compare={compare} close={() => setOverlay(null)} />
      )}
      </AnimatePresence>
    </>
  )
}
