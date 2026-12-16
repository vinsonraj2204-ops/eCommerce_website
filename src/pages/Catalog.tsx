import { useState } from 'react'
import { shell, dark, outline, textLink, eyebrow, title, Icon, Link, Photo, Crumbs, Empty, SectionHeading } from '../components/primitives'
import { Modal } from '../components/Modal'
import { ProductCard } from '../components/ProductCard'
import { products, mattressTypes, pathFor, productPath, catalogue, categoryImage, productSizes, discount, filterOptions, sorts } from '../data/products'
import { usePageTitle } from '../hooks/usePageTitle'
import type { Product, CardActions } from '../types'

function match(p: Product, label: string, option: string): boolean {
  switch (label) {
    case 'Size': return productSizes(p).includes(option)
    case 'Price':
      if (option === 'Under ₹5,000')      return p.price < 5000
      if (option === '₹5,000–₹8,000')     return p.price >= 5000 && p.price < 8000
      if (option === '₹8,000–₹15,000')    return p.price >= 8000 && p.price < 15000
      if (option === '₹15,000–₹25,000')   return p.price >= 15000 && p.price < 25000
      if (option === 'Above ₹25,000')      return p.price >= 25000
      return true
    case 'Type': return p.type === option
    case 'Firmness': return p.category === 'Mattresses' && p.firmness === option
    case 'Thickness': return `${p.thickness} inches` === option
    case 'Material': return p.material === option
    case 'Sleep position': return p.sleep === option
    case 'Rating': return p.rating >= Number.parseFloat(option)
    case 'Availability':
      if (option === 'In stock') return p.inStock !== false
      if (option === 'On offer') return (p.tags ?? []).includes('offer') || (p.old - p.price) / p.old >= 0.2
      return true
    default: return true
  }
}

export function Catalog({ name, actions }: { name: string; actions: CardActions }) {
  usePageTitle(name === 'All' ? 'Shop all products' : name === 'Offers' ? 'Offers' : name)
  const [filters, setFilters] = useState<Record<string, string[]>>({})
  const [sort, setSort] = useState(sorts[0])
  const [list, setList] = useState(false)
  const [mobileFilters, setMobileFilters] = useState(false)
  const [range, setRange] = useState({ min: '', max: '' })

  const forMattresses = name === 'Mattresses' || mattressTypes.some(type => name === `${type} Mattresses`)
  const base = products.filter(p =>
    name === 'All' ? true
    : name === 'Offers' ? discount(p) >= 25
    : name === 'Beds' ? ['Beds', 'Bed Frames'].includes(p.category)
    : name === 'Accessories' ? ['Sleep Accessories', 'Mattress Protectors'].includes(p.category)
    : p.category === name || `${p.type} Mattresses` === name
  )

  let filtered = base.filter(p =>
    Object.entries(filters).every(([label, values]) => !values.length || values.some(option => match(p, label, option)))
  )

  // Custom price range applies on top of any checked price bands
  const rangeMin = range.min.trim() === '' ? 0 : Number(range.min)
  const rangeMax = range.max.trim() === '' ? Infinity : Number(range.max)
  const rangeActive = (range.min.trim() !== '' || range.max.trim() !== '')
    && Number.isFinite(rangeMin) && rangeMin >= 0 && rangeMax >= rangeMin
  if (rangeActive) filtered = filtered.filter(p => p.price >= rangeMin && p.price <= rangeMax)

  const sortedFiltered = [...filtered]
  if (sort === sorts[1]) sortedFiltered.sort((a, b) => b.reviews - a.reviews)
  else if (sort === sorts[2]) sortedFiltered.sort((a, b) => a.price - b.price)
  else if (sort === sorts[3]) sortedFiltered.sort((a, b) => b.price - a.price)
  else if (sort === sorts[4]) sortedFiltered.sort((a, b) => b.rating - a.rating)
  else if (sort === sorts[5]) sortedFiltered.reverse()

  const applied = Object.values(filters).flat().length
  const heading = name === 'All' ? 'Shop all products' : name === 'Offers' ? 'The Restwell sleep sale' : name

  const filterPanel = (
    <div className="grid gap-2">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-lg font-extrabold">Filters</h2>
        {(applied > 0 || rangeActive) && <button className={`${textLink} text-clay`} onClick={() => { setFilters({}); setRange({ min: '', max: '' }) }}>Clear all</button>}
      </div>
      {filterOptions
        .filter(([label]) => forMattresses || ['All', 'Offers'].includes(name) || !['Type', 'Firmness', 'Thickness', 'Sleep position'].includes(label))
        .map(([label, options], index) => {
          const relevant = options.filter(option => base.some(p => match(p, label, option)))
          return relevant.length > 0 && (
            <details key={label} open={index < 2 || undefined} className="border-b border-line">
              <summary className="min-h-11 cursor-pointer py-3 text-sm font-bold">{label}</summary>
              <div className="pb-2">
                {relevant.map(option => (
                  <label key={option} className="flex min-h-11 cursor-pointer items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      className="size-4 accent-ink"
                      checked={(filters[label] || []).includes(option)}
                      onChange={e => {
                        const checked = e.target.checked
                        setFilters(prev => ({
                          ...prev,
                          [label]: checked
                            ? [...(prev[label] || []), option]
                            : (prev[label] || []).filter(v => v !== option),
                        }))
                      }}
                    />
                    {option}
                  </label>
                ))}
              </div>
            </details>
          )
        })
      }
      {/* Custom price range */}
      <details className="border-b border-line">
        <summary className="min-h-11 cursor-pointer py-3 text-sm font-bold">Custom price range</summary>
        <div className="grid gap-2 pb-3">
          <div className="flex items-center gap-2">
            <input
              type="number" min={0} inputMode="numeric" aria-label="Minimum price"
              placeholder="Min ₹" value={range.min}
              onChange={e => setRange(r => ({ ...r, min: e.target.value }))}
              className="min-h-11 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink"
            />
            <span className="text-muted" aria-hidden="true">–</span>
            <input
              type="number" min={0} inputMode="numeric" aria-label="Maximum price"
              placeholder="Max ₹" value={range.max}
              onChange={e => setRange(r => ({ ...r, max: e.target.value }))}
              className="min-h-11 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink"
            />
          </div>
          {(range.min.trim() !== '' && !Number.isFinite(rangeMin)) || (range.max.trim() !== '' && !Number.isFinite(rangeMax)) ? (
            <p role="status" className="text-xs text-clay">Enter valid numbers for the range.</p>
          ) : rangeActive ? (
            <p role="status" className="text-xs text-moss">
              Showing products priced {range.min.trim() !== '' ? `from ₹${rangeMin.toLocaleString('en-IN')}` : 'from ₹0'}{range.max.trim() !== '' ? ` up to ₹${rangeMax.toLocaleString('en-IN')}` : ' and above'}.
            </p>
          ) : null}
          <button type="button" className={`${textLink} text-clay`} onClick={() => setRange({ min: '', max: '' })}>Reset range</button>
        </div>
      </details>
    </div>
  )

  return (
    <main className={`${shell} pb-14`}>
      <Crumbs current={heading} />

      {/* Category hero */}
      <section className="grid overflow-hidden rounded-2xl bg-sand sm:min-h-52 sm:grid-cols-[1.45fr_1fr]">
        <div className="self-center p-6 sm:p-9">
          <p className={eyebrow}>The Restwell collection</p>
          <h1 className={`${title} mt-2`}>{heading}</h1>
          <p className="mt-3 max-w-lg text-muted">
            {name === 'Offers'
              ? 'Save on thoughtful sleep essentials, from supportive mattresses to softer finishing touches.'
              : forMattresses
                ? 'Find the right balance of comfort and support for the way you sleep.'
                : 'Explore thoughtfully made pieces for a more comfortable home.'}
          </p>
          {name === 'Offers' && (
            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              <span className="rounded-full bg-[#e5efe6] px-3 py-1 font-bold text-moss">Up to 35% off</span>
              <span className="rounded-full bg-[#e5efe6] px-3 py-1 font-bold text-moss">Free delivery</span>
              <span className="rounded-full bg-[#e5efe6] px-3 py-1 font-bold text-moss">100-night trial</span>
            </div>
          )}
        </div>
        <Photo src={categoryImage(name)} alt="" className="h-40 w-full sm:h-full sm:max-h-60" />
      </section>

      {/* Sub-nav for mattress types */}
      {forMattresses && (
        <nav aria-label="Mattress types" className="mt-4 flex flex-wrap gap-2">
          {['Mattresses', ...mattressTypes.map(t => `${t} Mattresses`)].map(label => (
            <Link key={label} to={pathFor(label)} className={`${name === label ? dark : outline} whitespace-nowrap`}>
              {label === 'Mattresses' ? 'All mattresses' : label}
            </Link>
          ))}
        </nav>
      )}
      {['Beds', 'Bed Frames', 'Accessories', 'Sleep Accessories', 'Mattress Protectors'].includes(name) && (
        <nav aria-label="Related categories" className="mt-4 flex flex-wrap gap-2">
          {(name.includes('Bed') ? ['Beds', 'Bed Frames'] : ['Accessories', 'Sleep Accessories', 'Mattress Protectors']).map(label => (
            <Link key={label} to={pathFor(label)} className={name === label ? dark : outline}>{label}</Link>
          ))}
        </nav>
      )}

      {/* Grid + sidebar */}
      <div className="mt-7 grid gap-6 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">{filterPanel}</aside>
        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5">
            <p role="status" className="text-sm font-bold">{sortedFiltered.length} {sortedFiltered.length === 1 ? 'product' : 'products'}</p>
            <div className="flex flex-wrap items-center gap-1.5">
              <button className={`${outline} lg:hidden`} onClick={() => setMobileFilters(true)}>
                Filters{applied || rangeActive ? ` (${applied + (rangeActive ? 1 : 0)})` : ''}
              </button>
              <select aria-label="Sort products" className="min-h-11 rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink" value={sort} onChange={e => setSort(e.target.value)}>
                {sorts.map(s => <option key={s}>{s}</option>)}
              </select>
              {[['grid', false], ['list', true]].map(([icon, state]) => (
                <button key={String(icon)} aria-pressed={list === state} aria-label={`${icon} view`}
                  onClick={() => setList(Boolean(state))}
                  className={`${list === state ? 'relative grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-sand' : 'relative grid size-11 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-sand bg-white'}`}>
                  <Icon name={String(icon)} size={18} />
                </button>
              ))}
            </div>
          </div>

          {sortedFiltered.length
            ? <div className={`grid gap-3 sm:gap-5 ${list ? 'grid-cols-1' : 'grid-cols-2 xl:grid-cols-3'}`}>
                {sortedFiltered.map(p => <ProductCard p={p} actions={actions} key={p.id} list={list} />)}
              </div>
            : <Empty title="No products match these filters" copy="Try a different option or clear the filters." action={<button className={dark} onClick={() => { setFilters({}); setRange({ min: '', max: '' }) }}>Clear filters</button>} />
          }

          {/* Buying guide */}
          <div className="mt-8 rounded-xl bg-sand p-5">
            <p className={eyebrow}>Buying guide</p>
            <h2 className="mt-2 font-display text-xl font-extrabold">
              {forMattresses ? 'Which mattress is right for you?' : `Choosing ${name === 'All' || name === 'Offers' ? 'sleep essentials' : name.toLowerCase()}`}
            </h2>
            <p className="mt-2 text-sm text-muted">
              {forMattresses
                ? 'Start with your sleep position, preferred feel and bed size, then compare materials and support.'
                : 'Check dimensions, materials and care requirements before choosing the best fit for your room.'}
            </p>
            <Link to={forMattresses ? '/quiz' : '/guide/size'} className={textLink}>
              {forMattresses ? 'Take the mattress finder' : 'Read the buying guide'} <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </div>

      {/* More guides for mattresses */}
      {forMattresses && (
        <section className="mt-10">
          <SectionHeading tag="Know before you buy" heading="Mattress guides" />
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ['firmness', 'How to choose the right firmness', '/images/category-0.webp'],
              ['size', 'Finding the right size for your room', '/images/category-1.webp'],
              ['materials', 'Memory foam, latex or springs?', '/images/category-5.webp'],
            ].map(([id, guideTitle, img]) => (
              <Link key={id} to={`/guide/${id}`} className="group overflow-hidden rounded-xl border border-line bg-white">
                <Photo src={img} alt="" className="aspect-[2] w-full" />
                <div className="p-4">
                  <h3 className="font-display font-extrabold group-hover:underline">{guideTitle}</h3>
                  <span className="mt-2 inline-flex gap-1 text-sm font-bold">Read guide <Icon name="arrow" size={15} /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {mobileFilters && (
        <Modal title="Filter products" close={() => setMobileFilters(false)} side>
          {filterPanel}
          <button onClick={() => setMobileFilters(false)} className={`${dark} mt-5 w-full`}>
            Show {sortedFiltered.length} products
          </button>
        </Modal>
      )}
    </main>
  )
}
