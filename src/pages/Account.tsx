import { useState } from 'react'
import { shell, dark, outline, textLink, title, money, Icon, Link, Crumbs, Empty } from '../components/primitives'
import { catalogue } from '../data/products'
import { usePageTitle } from '../hooks/usePageTitle'
import type { Customer, Address, Order, Ticket } from '../types'

function Input({ label, value, change, type = 'text', pattern, required = true }: { label: string; value: string; change: (v: string) => void; type?: string; pattern?: string; required?: boolean }) {
  return (
    <label className="grid gap-1.5 text-sm font-bold">
      {label}
      <input className="min-h-11 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm font-normal text-ink" value={value} type={type} pattern={pattern} required={required} onChange={e => change(e.target.value)} />
    </label>
  )
}

function AddressFields({ address, setAddress }: { address: Address; setAddress: (a: Address) => void }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {(['street', 'city', 'state', 'pin'] as const).map(key => (
        <Input key={key} label={{ street: 'Street address', city: 'City', state: 'State', pin: '6-digit PIN code' }[key]} value={address[key]} change={value => setAddress({ ...address, [key]: value })} pattern={key === 'pin' ? '[1-9][0-9]{5}' : undefined} />
      ))}
    </div>
  )
}

const emptyCustomer: Customer = { name: '', email: '', mobile: '' }
const emptyAddress: Address = { street: '', city: '', state: '', pin: '' }

const accountLinks = [
  ['Profile', '/account'],
  ['My orders', '/account/orders'],
  ['Order tracking', '/track'],
  ['Saved addresses', '/account/addresses'],
  ['Wishlist', '/wishlist'],
  ['Returns & refunds', '/account/returns'],
  ['Support requests', '/account/requests'],
]

type AccountProps = {
  section: string
  customer: Customer | null
  setCustomer: (c: Customer) => void
  addresses: Address[]
  setAddresses: (a: Address[]) => void
  orders: Order[]
  tickets: Ticket[]
  signOut: () => void
}

export function Account({ section, customer, setCustomer, addresses, setAddresses, orders, tickets, signOut }: AccountProps) {
  const [profile, setProfile] = useState(customer || emptyCustomer)
  const [address, setAddress] = useState(emptyAddress)
  const [status, setStatus] = useState('')
  usePageTitle('My Account')

  const label = ({
    orders: 'My orders',
    addresses: 'Saved addresses',
    returns: 'Returns & refunds',
    requests: 'Support requests',
  } as Record<string, string>)[section] || 'Profile'

  return (
    <main className={`${shell} pb-14`}>
      <Crumbs current={label} />
      <h1 className={`${title} mt-2 mb-5`}>My account</h1>
      <div className="grid gap-5 md:grid-cols-[220px_1fr]">
        <nav aria-label="Account navigation" className="flex flex-wrap gap-1 self-start rounded-xl border border-line bg-white p-2 md:grid">
          {accountLinks.map(([name, url]) => (
            <Link key={name} to={url} className={`flex min-h-11 items-center rounded-lg px-3 text-sm font-bold ${name === label ? 'bg-ink text-white' : 'hover:bg-sand'}`}>
              {name}
            </Link>
          ))}
          {customer && (
            <button onClick={signOut} className="flex min-h-11 w-full items-center rounded-lg px-3 text-sm font-bold text-clay hover:bg-sand">
              Sign out
            </button>
          )}
        </nav>

        <section className="rounded-xl border border-line bg-white p-5 sm:p-7">
          <h2 className="mb-4 font-display text-xl font-extrabold">{label}</h2>

          {label === 'Profile' && (
            customer
              ? (
                <form className="grid max-w-lg gap-3" onSubmit={e => { e.preventDefault(); setCustomer(profile); setStatus('Profile updated for this session.') }}>
                  <Input label="Full name" value={profile.name} change={name => setProfile({ ...profile, name })} />
                  <Input label="Email" type="email" required={false} value={profile.email} change={email => setProfile({ ...profile, email })} />
                  <Input label="Mobile number" type="tel" required={false} pattern="[0-9]{10}" value={profile.mobile} change={mobile => setProfile({ ...profile, mobile })} />
                  <div className="flex flex-wrap gap-2">
                    <button className={dark}>Save profile</button>
                    <button type="button" className={outline} onClick={signOut}>Sign out</button>
                  </div>
                </form>
              )
              : <Empty title="Sign in to your demo account" copy="Try updating your profile or saving an address for this preview session." action={<Link to="/login" className={dark}>Sign in or register</Link>} />
          )}

          {label === 'My orders' && (
            orders.length
              ? (
                <div className="grid gap-3">
                  {orders.map(order => (
                    <div className="rounded-lg border border-line p-4" key={order.id}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="font-display font-extrabold">{order.id}</p>
                          <p className="mt-0.5 text-sm text-muted">{order.date} · {order.lines.reduce((n, line) => n + line.qty, 0)} items · {money(order.total)}</p>
                        </div>
                        <span className="rounded-full bg-[#e5efe6] px-3 py-1 text-xs font-bold text-moss">
                          {['Confirmed', 'Processing', 'Shipped', 'Out for delivery', 'Delivered'][order.step]}
                        </span>
                      </div>
                      <Link to={`/track/${order.id}`} className={`${textLink} mt-2 text-clay`}>Track order <Icon name="arrow" size={16} /></Link>
                    </div>
                  ))}
                </div>
              )
              : <Empty title="No orders in this session" copy="Orders placed through demo checkout will appear here." action={<Link to={catalogue} className={dark}>Shop mattresses</Link>} />
          )}

          {label === 'Saved addresses' && (
            <div className="grid gap-4">
              {addresses.length === 0 && <p className="text-sm text-muted">No saved addresses yet.</p>}
              {addresses.map((a, i) => (
                <div key={`${a.street}-${i}`} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line p-3 text-sm">
                  <span>{a.street}, {a.city}, {a.state} {a.pin}</span>
                  <button className={textLink} onClick={() => setAddresses(addresses.filter((_, j) => j !== i))}>Remove</button>
                </div>
              ))}
              <form className="grid gap-3" onSubmit={e => { e.preventDefault(); setAddresses([...addresses, address]); setAddress(emptyAddress); setStatus('Address saved for this session.') }}>
                <h3 className="font-bold">Add an address</h3>
                <AddressFields address={address} setAddress={setAddress} />
                <button className={`${dark} justify-self-start`}>Save address</button>
              </form>
            </div>
          )}

          {label === 'Returns & refunds' && (
            <>
              <p className="text-muted">Need to return an item? Start a request with your order number. No real return is created in this demo.</p>
              <Link to="/support/returns" className={`${dark} mt-4`}>Return policy and requests</Link>
            </>
          )}

          {label === 'Support requests' && (
            <>
              <p className="mb-3 text-sm text-muted">{tickets.length ? 'Requests created during this session:' : 'No local support requests yet.'}</p>
              {tickets.map(t => (
                <div key={t.id} className="mb-3 rounded-lg border border-line p-3 text-sm">
                  <b>{t.id} · {t.topic}</b>
                  <p className="mt-1 break-words text-muted">{t.message}</p>
                </div>
              ))}
              <Link to="/support" className={dark}>Start a support request</Link>
            </>
          )}

          {status && <p role="status" className="mt-3 text-sm text-moss">{status}</p>}
        </section>
      </div>
    </main>
  )
}
