import React, { type ReactNode } from 'react'
import { delivery } from '../data/products'

// ── Design tokens ──────────────────────────────────────────────────────────────
export const shell = 'mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14'
export const btn = 'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:px-5'
export const dark = `${btn} bg-ink text-white hover:bg-[#284760]`
export const outline = `${btn} border border-ink/35 text-ink hover:bg-sand`
export const textLink = 'inline-flex min-h-11 w-fit items-center gap-2 text-sm font-bold hover:underline underline-offset-4'
export const field = 'min-h-11 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink'
export const iconBtn = 'relative grid size-11 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-sand'
export const title = 'font-display text-3xl font-extrabold tracking-[-.045em] sm:text-[40px] sm:leading-[1.14]'
export const eyebrow = 'text-sm font-bold uppercase tracking-[.18em] text-clay'
export const money = (amount: number) => `₹${amount.toLocaleString('en-IN')}`

// ── Icons ──────────────────────────────────────────────────────────────────────
const icons: Record<string, ReactNode> = {
  moon: <path d="M20.8 14.1a8.8 8.8 0 0 1-10.9-10.9 8.9 8.9 0 1 0 10.9 10.9Z"/>,
  search: <><circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 4 4"/></>,
  user: <><circle cx="12" cy="8" r="3.3"/><path d="M5 21v-2a7 6 0 0 1 14 0v2"/></>,
  heart: <path d="M20.8 5.7a5 5 0 0 0-7 0L12 7.5l-1.8-1.8a5 5 0 0 0-7 7L12 21l8.8-8.3a5 5 0 0 0 0-7Z"/>,
  bag: <><rect x="4" y="7" width="16" height="14" rx="2"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/></>,
  arrow: <path d="M3.5 12h16m-6-6 6 6-6 6"/>,
  chevron: <path d="m6 9 6 6 6-6"/>,
  truck: <><path d="M2 5h13v12H2zm13 5h4l3 4v3h-7"/><circle cx="6" cy="18" r="2" fill="currentColor"/><circle cx="18" cy="18" r="2" fill="currentColor"/></>,
  shield: <><path d="m12 2 8 3v6c0 5-3.3 8.2-8 11-4.7-2.8-8-6-8-11V5z"/><path d="m8 12 3 3 5-6"/></>,
  rotate: <><path d="M4 12a8 8 0 1 1 2 5.5M4 5v7h7"/></>,
  menu: <path d="M3 6h18M3 12h18M3 18h18"/>,
  x: <path d="m6 6 12 12M18 6 6 18"/>,
  star: <path d="m12 2 3 6.4 7 .9-5 5 1.2 7L12 18l-6.2 3.3 1.2-7-5-5 7-.9z"/>,
  grid: <path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z"/>,
  list: <path d="M8 5h13M8 12h13M8 19h13M3 5h1m-1 7h1m-1 7h1"/>,
  check: <path d="m4 12 5 5L20 6"/>,
  plus: <path d="M12 5v14M5 12h14"/>,
  minus: <path d="M5 12h14"/>,
  sparkle: <><path d="M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z"/><path d="M20 2v4m-2-2h4"/></>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  chat: <path d="M21 11a9 8 0 0 1-9 8c-1.5 0-3-.3-4.3-.9L3 21l1.3-5.2A8 8 0 0 1 3 11a9 8 0 0 1 18 0Z"/>,
  gift: <><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 13h18"/><path d="M8 8a3 3 0 0 1 4-4c1.1 1.1 1 3 1 4"/><path d="M16 8a3 3 0 0 0-4-4c-1.1 1.1-1 3-1 4"/></>,
  tag: <><path d="M12 2H2v10l9.3 9.3a2 2 0 0 0 2.8 0l7-7a2 2 0 0 0 0-2.8L12 2Z"/><circle cx="7" cy="7" r="1.5" fill="currentColor"/></>,
  mail: <><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/></>,
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1l-1.3 1.3a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7A2 2 0 0 1 22 16.9Z"/>,
  map: <><path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15m6-12v15"/></>,
  zap: <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/>,
}

export function Icon({ name, size = 22, fill = 'none' }: { name: string; size?: number; fill?: string }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={fill}
      stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      {icons[name]}
    </svg>
  )
}

export function Photo({ src, alt, className = '', eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const [broken, setBroken] = React.useState('')
  return broken === src
    ? <div className={`grid place-items-center bg-sand text-center text-sm text-muted ${className}`} role="img" aria-label={alt}><span>Image unavailable</span></div>
    : <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} onError={() => setBroken(src)} className={`object-cover ${className}`} />
}

export function Link({ to, children, className = '', onClick }: { to: string; children: ReactNode; className?: string; onClick?: () => void }) {
  return <a className={className} href={`#${to}`} onClick={onClick}>{children}</a>
}

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link to="/" className="inline-flex min-h-11 shrink-0 items-center gap-2.5">
      <span className={`grid size-[33px] place-items-center rounded-full ${inverted ? 'bg-paper text-ink' : 'bg-ink text-white'}`}>
        <Icon name="moon" size={19} />
      </span>
      <span className="font-display text-[26px] leading-none font-extrabold tracking-[-.075em]">
        restwell<span className={inverted ? 'text-[#f0c4ad]' : 'text-clay'}>.</span>
      </span>
      <span className="sr-only"> Home</span>
    </Link>
  )
}

export function SectionHeading({ tag, heading, copy, action, center = false }: { tag: string; heading: string; copy?: string; action?: ReactNode; center?: boolean }) {
  return (
    <div className={`mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-8 ${center ? 'justify-center text-center' : ''}`}>
      <div>
        <p className={eyebrow}>{tag}</p>
        <h2 className={`${title} mt-2`}>{heading}</h2>
        {copy && <p className="mt-2.5 text-base text-muted">{copy}</p>}
      </div>
      {action}
    </div>
  )
}

export function Crumbs({ current, parent }: { current: string; parent?: [string, string] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 py-4 text-sm text-muted">
      <Link to="/" className="inline-flex min-h-11 items-center hover:underline">Home</Link>
      {parent && <>{' / '}<Link to={parent[1]} className="inline-flex min-h-11 items-center hover:underline">{parent[0]}</Link></>}
      {' / '}
      <span aria-current="page" className="font-bold text-ink">{current}</span>
    </nav>
  )
}

export function Empty({ title: heading, copy, action }: { title: string; copy: string; action?: ReactNode }) {
  return (
    <div className="rounded-xl border border-line bg-white px-5 py-14 text-center">
      <span className="mx-auto grid size-14 place-items-center rounded-full bg-sand text-clay">
        <Icon name="moon" />
      </span>
      <h2 className="mt-4 font-display text-xl font-extrabold">{heading}</h2>
      <p className="mt-2 mb-5 text-sm text-muted">{copy}</p>
      {action}
    </div>
  )
}

export function Quantity({ qty, onChange }: { qty: number; onChange: (n: number) => void }) {
  return (
    <div className="inline-flex items-center overflow-hidden rounded-lg border border-line bg-white">
      <button type="button" aria-label="Decrease quantity" disabled={qty <= 1} className={`${iconBtn} rounded-none disabled:opacity-45`} onClick={() => onChange(qty - 1)}>
        <Icon name="minus" size={16} />
      </button>
      <output aria-label="Quantity" className="min-w-8 text-center text-sm font-bold">{qty}</output>
      <button type="button" aria-label="Increase quantity" disabled={qty >= 10} className={`${iconBtn} rounded-none disabled:opacity-45`} onClick={() => onChange(qty + 1)}>
        <Icon name="plus" size={16} />
      </button>
    </div>
  )
}

export function Choices<T extends string | number>({
  label, options, selected, change, format,
}: {
  label: string; options: T[]; selected: T; change: (value: T) => void; format?: (value: T) => string
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-bold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map(value => (
          <button key={String(value)} type="button" aria-pressed={selected === value}
            className={selected === value ? dark : outline} onClick={() => change(value)}>
            {format ? format(value) : String(value)}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export function Accordions({ entries }: { entries: [string, string][] }) {
  return (
    <div className="divide-y divide-line rounded-xl border border-line bg-white">
      {entries.map(([name, copy]) => (
        <details className="px-4 sm:px-5" key={name}>
          <summary className="min-h-11 cursor-pointer py-3.5 font-bold">{name}</summary>
          <p className="pb-4 text-sm leading-relaxed text-muted">{copy}</p>
        </details>
      ))}
    </div>
  )
}

export function PinCheck({ compact = false }: { compact?: boolean }) {
  const [pin, setPin] = React.useState('')
  const [result, setResult] = React.useState('')
  return (
    <form onSubmit={e => {
      e.preventDefault()
      setResult(/^[1-9]\d{5}$/.test(pin)
        ? `Estimated delivery by ${delivery()} to ${pin} (demo estimate).`
        : 'Enter a valid 6-digit Indian PIN code.')
    }}>
      <label className="mb-2 flex items-center gap-2 text-sm font-bold">
        <Icon name="pin" size={17} />
        <span>{compact ? 'Delivery estimate' : 'Check delivery to your PIN code'}</span>
      </label>
      <div className="flex gap-2">
        <input className={field} inputMode="numeric" maxLength={6} aria-label="Delivery PIN code"
          placeholder="Enter 6-digit PIN code" value={pin}
          onChange={e => { setPin(e.target.value.replace(/\D/g, '')); setResult('') }} />
        <button className={outline}>Check</button>
      </div>
      {result && <p className="mt-2 text-sm text-muted" role="status">{result}</p>}
    </form>
  )
}

export function Input({ label, value, change, type = 'text', pattern, required = true }: { label: string; value: string; change: (value: string) => void; type?: string; pattern?: string; required?: boolean }) {
  return (
    <label className="grid gap-1.5 text-sm font-bold">
      {label}
      <input className={`${field} font-normal`} value={value} type={type} pattern={pattern} required={required} onChange={e => change(e.target.value)} />
    </label>
  )
}
