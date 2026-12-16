import { useState } from 'react'
import { shell, dark, outline, title, money, Icon, Link, Crumbs, Choices, Empty } from '../components/primitives'
import { Summary } from './Cart'
import { findProduct, catalogue, delivery } from '../data/products'
import { totals } from '../data/pricing'
import { usePageTitle } from '../hooks/usePageTitle'
import type { Line, Customer, Address } from '../types'

type CheckoutProps = {
  lines: Line[]
  coupon: string
  customer: Customer | null
  addresses: Address[]
  complete: (email: string, shipping: number, estimate: string) => void
}

const emptyCustomer: Customer = { name: '', email: '', mobile: '' }
const emptyAddress: Address = { street: '', city: '', state: '', pin: '' }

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

const checkoutSteps = ['Customer info', 'Delivery address', 'Delivery options', 'Payment method', 'Review order', 'Confirmation']

export function Checkout({ lines, coupon, customer, addresses, complete }: CheckoutProps) {
  usePageTitle('Checkout')
  const [step, setStep] = useState(0)
  const [contact, setContact] = useState<Customer>(customer || emptyCustomer)
  const [address, setAddress] = useState<Address>(addresses[0] || emptyAddress)
  const [speed, setSpeed] = useState('Standard delivery')
  const [payment, setPayment] = useState('UPI')
  const shipping = speed === 'Express delivery' ? 299 : 0
  const estimate = delivery(shipping ? 2 : 4)

  if (!lines.length) {
    return (
      <main className={`${shell} pb-14`}>
        <Crumbs current="Checkout" />
        <Empty title="Nothing to check out yet" copy="Add an item to your cart to continue." action={<Link to={catalogue} className={dark}>Shop mattresses</Link>} />
      </main>
    )
  }

  return (
    <main className={`${shell} pb-14`}>
      <Crumbs current="Checkout" />
      <h1 className={`${title} mb-4`}>Checkout</h1>

      {/* Progress steps */}
      <ol className="mb-5 flex flex-wrap gap-2" aria-label="Checkout progress">
        {checkoutSteps.slice(0, 5).map((label, i) => (
          <li key={label}>
            <button
              disabled={i > step}
              onClick={() => setStep(i)}
              aria-current={i === step ? 'step' : undefined}
              className={`inline-flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${i === step ? 'bg-ink text-white' : i < step ? 'border border-ink/35 text-ink' : 'border border-ink/35 text-ink'}`}
            >
              {i < step ? <Icon name="check" size={14} /> : null}
              {i + 1}. {label}
            </button>
          </li>
        ))}
      </ol>

      <div className="grid items-start gap-5 lg:grid-cols-[1.45fr_1fr]">
        <form
          className="grid gap-4 rounded-xl border border-line bg-white p-5 sm:p-7"
          onSubmit={e => {
            e.preventDefault()
            if (step === 4) complete(contact.email, shipping, estimate)
            else setStep(s => s + 1)
          }}
        >
          <h2 className="font-display text-xl font-extrabold">{checkoutSteps[step]}</h2>

          {step === 0 && (
            <>
              <p className="text-sm text-muted">{customer ? 'Confirm your contact details.' : "You're checking out as a guest. No account is required."}</p>
              <Input label="Full name" value={contact.name} change={name => setContact({ ...contact, name })} />
              <Input label="Email address" type="email" value={contact.email} change={email => setContact({ ...contact, email })} />
              <Input label="Mobile number (10 digits)" type="tel" pattern="[0-9]{10}" value={contact.mobile} change={mobile => setContact({ ...contact, mobile })} />
            </>
          )}

          {step === 1 && <AddressFields address={address} setAddress={setAddress} />}

          {step === 2 && (
            <>
              <Choices label="Choose delivery speed" options={['Standard delivery', 'Express delivery']} selected={speed} change={setSpeed} />
              <div className="rounded-lg bg-sand p-3 text-sm">
                <p><b>Standard delivery</b> — Free · Estimated by {delivery(4)}</p>
                <p className="mt-1"><b>Express delivery</b> — ₹299 · Estimated by {delivery(2)}</p>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <Choices label="Choose payment method" options={['UPI', 'Credit/Debit Card', 'Net Banking', 'Cash on Delivery', 'EMI']} selected={payment} change={setPayment} />
              <p className="text-sm text-muted">Prototype checkout only. No payment details are collected and you won't be charged.</p>
              {payment === 'EMI' && (
                <div className="rounded-lg bg-sand p-3 text-sm">
                  <p className="font-bold">EMI options (illustrative)</p>
                  {[3, 6, 9, 12].map(months => (
                    <p key={months} className="mt-1 text-muted">{months} months · {money(Math.ceil((lines.reduce((t, l) => t + l.unit * l.qty, 0) + shipping) / months))}/month</p>
                  ))}
                </div>
              )}
            </>
          )}

          {step === 4 && (
            <div className="grid gap-3 text-sm">
              <div className="rounded-lg bg-sand p-3">
                <p><b>Contact:</b> {contact.name} · {contact.email} · {contact.mobile}</p>
                <p className="mt-1"><b>Ship to:</b> {address.street}, {address.city}, {address.state} {address.pin}</p>
                <p className="mt-1"><b>Delivery:</b> {speed} by {estimate}</p>
                <p className="mt-1"><b>Payment:</b> {payment} (demo)</p>
              </div>
              <ul className="grid gap-1 rounded-lg border border-line p-3">
                {lines.map(line => (
                  <li key={line.key} className="flex justify-between">
                    <span>{line.qty} × {findProduct(line.id)?.name} · {line.size}</span>
                    <span className="font-bold">{money(line.unit * line.qty)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {step > 0 && <button type="button" className={outline} onClick={() => setStep(s => s - 1)}>Back</button>}
            <button className={dark}>{step === 4 ? 'Place demo order' : 'Continue'} <Icon name="arrow" size={17} /></button>
          </div>
        </form>

        <Summary lines={lines} coupon={coupon} shipping={shipping} />
      </div>
    </main>
  )
}
