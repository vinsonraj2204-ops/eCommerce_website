import { useState } from 'react'
import { shell, dark, eyebrow, title, Icon, Link, Crumbs, SectionHeading } from '../components/primitives'
import { faq } from '../data/products'
import { usePageTitle } from '../hooks/usePageTitle'

const faqCategories = [
  {
    id: 'trial',
    label: 'Trial & returns',
    icon: 'rotate',
    entries: [faq[0], faq[3]] as [string, string][],
  },
  {
    id: 'warranty',
    label: 'Warranty',
    icon: 'shield',
    entries: [faq[2]] as [string, string][],
  },
  {
    id: 'delivery',
    label: 'Delivery',
    icon: 'truck',
    entries: [faq[3], faq[4]] as [string, string][],
  },
  {
    id: 'ordering',
    label: 'Ordering & payment',
    icon: 'bag',
    entries: [faq[6], faq[7]] as [string, string][],
  },
  {
    id: 'product',
    label: 'Product & care',
    icon: 'moon',
    entries: [faq[1], faq[5], faq[8]] as [string, string][],
  },
]

export function FAQ() {
  usePageTitle('FAQ — Help Centre')
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [search, setSearch] = useState('')

  const allEntries = faq
  const searchResults = search.trim()
    ? allEntries.filter(([q, a]) => `${q} ${a}`.toLowerCase().includes(search.toLowerCase()))
    : []

  return (
    <main className={`${shell} pb-14`}>
      <Crumbs current="FAQ" />

      {/* Hero */}
      <div className="rounded-2xl bg-sand p-6 sm:p-10 text-center">
        <p className={eyebrow}>Help centre</p>
        <h1 className={`${title} mt-2`}>Frequently asked questions</h1>
        <p className="mt-3 text-muted">Find quick answers to the most common questions about Restwell products, delivery and support.</p>

        {/* Search */}
        <div className="mx-auto mt-5 max-w-md">
          <label htmlFor="faq-search" className="sr-only">Search FAQ</label>
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
              <Icon name="search" size={18} />
            </span>
            <input
              id="faq-search"
              type="search"
              placeholder="Search for answers…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="min-h-12 w-full rounded-xl border border-line bg-white pl-10 pr-4 py-2.5 text-sm text-ink"
            />
          </div>
        </div>
      </div>

      {/* Search results */}
      {search.trim() && (
        <section className="mt-6">
          <p className="mb-3 text-sm font-bold text-muted">{searchResults.length} result{searchResults.length !== 1 ? 's' : ''} for "{search}"</p>
          <div className="divide-y divide-line rounded-xl border border-line bg-white">
            {searchResults.length
              ? searchResults.map(([q, a]) => (
                <details className="px-4 sm:px-5" key={q}>
                  <summary className="min-h-11 cursor-pointer py-3.5 font-bold">{q}</summary>
                  <p className="pb-4 text-sm leading-relaxed text-muted">{a}</p>
                </details>
              ))
              : <p className="p-5 text-sm text-muted">No results found. Try a different term or <Link to="/support" className="font-bold underline">contact our team</Link>.</p>
            }
          </div>
        </section>
      )}

      {/* Categories */}
      {!search.trim() && (
        <>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {faqCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
                aria-pressed={activeCategory === cat.id}
                className={`flex flex-col items-center gap-2 rounded-xl border p-4 text-center transition-colors ${activeCategory === cat.id ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:bg-sand'}`}
              >
                <Icon name={cat.icon} size={22} />
                <span className="text-sm font-bold">{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Active category entries */}
          {activeCategory && (
            <section className="mt-5">
              <h2 className="mb-3 font-display text-xl font-extrabold">
                {faqCategories.find(c => c.id === activeCategory)?.label}
              </h2>
              <div className="divide-y divide-line rounded-xl border border-line bg-white">
                {(faqCategories.find(c => c.id === activeCategory)?.entries || []).map(([q, a]) => (
                  <details className="px-4 sm:px-5" key={q}>
                    <summary className="min-h-11 cursor-pointer py-3.5 font-bold">{q}</summary>
                    <p className="pb-4 text-sm leading-relaxed text-muted">{a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* All questions */}
          <section className="mt-8">
            <SectionHeading tag="All questions" heading="Complete FAQ" />
            <div className="divide-y divide-line rounded-xl border border-line bg-white">
              {allEntries.map(([q, a]) => (
                <details className="px-4 sm:px-5" key={q}>
                  <summary className="min-h-11 cursor-pointer py-3.5 font-bold">{q}</summary>
                  <p className="pb-4 text-sm leading-relaxed text-muted">{a}</p>
                </details>
              ))}
            </div>
          </section>
        </>
      )}

      {/* Still need help */}
      <div className="mt-10 flex flex-col items-center rounded-2xl bg-sand p-6 text-center sm:p-10">
        <span className="grid size-14 place-items-center rounded-full bg-white text-clay">
          <Icon name="chat" size={24} />
        </span>
        <h2 className="mt-4 font-display text-2xl font-extrabold">Still need help?</h2>
        <p className="mt-2 text-muted">Our team is available Monday–Saturday, 9 AM–6 PM IST.</p>
        <Link to="/support" className={`${dark} mt-5`}>Contact customer care <Icon name="arrow" size={17} /></Link>
      </div>
    </main>
  )
}
