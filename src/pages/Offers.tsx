import { useState } from 'react'
import { shell, dark, outline, textLink, eyebrow, title, money, Icon, Photo, Link, Crumbs, SectionHeading, Empty } from '../components/primitives'
import { ProductCard } from '../components/ProductCard'
import { RevealSection, StaggerGrid, StaggerItem, motion } from '../components/motion'
import { products, activeOffers, pathFor, productPath, discount } from '../data/products'
import { usePageTitle } from '../hooks/usePageTitle'
import type { CardActions, Offer } from '../types'

const photos = (i: number) => `/images/category-${i}.webp`

function daysLeft(endDate: string): number {
  const end = new Date(endDate)
  const now = new Date()
  return Math.max(0, Math.ceil((end.getTime() - now.getTime()) / 86400000))
}

function OfferCard({ offer }: { offer: Offer }) {
  const days = daysLeft(offer.endDate)
  return (
    <motion.article
      className="group overflow-hidden rounded-2xl border border-line bg-white"
      whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(23,44,63,0.10)' }}
      transition={{ duration: 0.22 }}
    >
      {offer.image && (
        <div className="overflow-hidden bg-sand">
          <Photo src={offer.image} alt={offer.title} className="aspect-[2.2] w-full transition-transform duration-500 group-hover:scale-105" />
        </div>
      )}
      <div className="p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <span className="rounded-full bg-[#e9dbcb] px-3 py-0.5 text-xs font-bold text-clay">
            {offer.badge ?? offer.title}
          </span>
          {days <= 30 && (
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${days <= 7 ? 'bg-red-50 text-red-600' : 'bg-[#e5efe6] text-moss'}`}>
              {days === 0 ? 'Ends today' : `${days} day${days === 1 ? '' : 's'} left`}
            </span>
          )}
        </div>
        <h3 className="mt-3 font-display text-lg font-extrabold">{offer.title}</h3>
        <p className="mt-1 text-sm text-muted">{offer.description}</p>
        {offer.code && (
          <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-dashed border-clay/50 bg-[#fdf6f0] px-3 py-1.5">
            <Icon name="tag" size={15} />
            <span className="font-mono text-sm font-bold text-clay">{offer.code}</span>
            <span className="text-xs text-muted">· Copy code</span>
          </div>
        )}
        {offer.minOrderValue && (
          <p className="mt-2 text-xs text-muted">Min. order value: {money(offer.minOrderValue)}</p>
        )}
        <Link to="/shop/Offers" className={`${textLink} mt-4 text-clay`}>
          Shop this offer <Icon name="arrow" size={15} />
        </Link>
      </div>
    </motion.article>
  )
}

export function OffersPage({ actions }: { actions: CardActions }) {
  usePageTitle('Offers & Promotions')
  const [activeTab, setActiveTab] = useState<string>('All')
  const liveOffers = activeOffers()
  const tabs = ['All', 'Mattresses', 'Bundles', 'Accessories', 'New Arrivals']

  // Products on sale (discount >= 20%)
  const saleProducts = products.filter(p => discount(p) >= 20)

  const filteredSaleProducts =
    activeTab === 'All' ? saleProducts
    : activeTab === 'Mattresses' ? saleProducts.filter(p => p.category === 'Mattresses')
    : activeTab === 'Bundles' ? saleProducts.filter(p => (p.tags ?? []).includes('bundle') || discount(p) >= 30)
    : activeTab === 'Accessories' ? saleProducts.filter(p => ['Sleep Accessories', 'Mattress Protectors', 'Pillows'].includes(p.category))
    : activeTab === 'New Arrivals' ? saleProducts.filter(p => (p.tags ?? []).includes('new') || (p.badge ?? '').toLowerCase().includes('new'))
    : saleProducts

  return (
      <main className={`${shell} pb-14`}>
        <Crumbs current="Offers" />

        {/* Hero */}
        <RevealSection className="relative overflow-hidden rounded-2xl bg-ink text-white">
          <div className="absolute inset-0 opacity-30">
            <Photo src={photos(0)} alt="" className="size-full" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-transparent" />
          <div className="relative p-8 sm:p-12">
            <p className={eyebrow} style={{ color: '#f0c4ad' }}>Limited period</p>
            <h1 className={`${title} mt-2 text-white`}>The Sleep Sale</h1>
            <p className="mt-3 max-w-md text-lg text-[#e3e7eb]">
              Save up to 35% on our bestselling mattresses, pillows, and sleep accessories.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {['UP TO 35% OFF', 'FREE DELIVERY', '100-NIGHT TRIAL'].map(tag => (
                <span key={tag} className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-bold">
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/shop/Mattresses" className={`${dark} bg-paper text-ink hover:bg-sand`}>
                Shop mattresses <Icon name="arrow" size={17} />
              </Link>
              <Link to="/quiz" className={`${outline} border-white/40 text-white hover:bg-white/10`}>
                Find my mattress
              </Link>
            </div>
          </div>
        </RevealSection>

        {/* Active offer cards */}
        {liveOffers.length > 0 && (
          <RevealSection className="mt-12">
            <SectionHeading tag="Current promotions" heading="Active offers" copy="All prices are automatically applied at checkout." />
            <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {liveOffers.map(o => (
                <StaggerItem key={o.id}>
                  <OfferCard offer={o} />
                </StaggerItem>
              ))}
            </StaggerGrid>
          </RevealSection>
        )}

        {/* Coupon codes summary */}
        <RevealSection className="mt-10">
          <div className="rounded-2xl bg-[#f5efe6] p-6 sm:p-8">
            <p className={eyebrow}>Coupon codes</p>
            <h2 className="mt-2 font-display text-2xl font-extrabold">Use these at checkout</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { code: 'REST10', desc: '10% off any order', min: '₹5,000 min.' },
                { code: 'SLEEP20', desc: '20% off — Mattress + Pillow combo', min: '₹8,000 min.' },
                { code: 'NEW1500', desc: '₹1,500 flat off new arrivals', min: 'Drift or Terra Hybrid' },
              ].map(({ code, desc, min }) => (
                <div key={code} className="rounded-xl border border-line bg-white p-4">
                  <div className="flex items-center gap-2">
                    <Icon name="tag" size={16} />
                    <span className="font-mono text-lg font-extrabold text-clay">{code}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted">{desc}</p>
                  <p className="mt-0.5 text-xs text-muted">{min}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>

        {/* Sale products */}
        <section className="mt-12">
          <SectionHeading tag="On sale now" heading="Products with active discounts" />

          {/* Category tabs */}
          <nav aria-label="Offer categories" className="mb-6 flex flex-wrap gap-2">
            {tabs.map(tab => (
              <motion.button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`${tab === activeTab ? dark : outline} whitespace-nowrap`}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.1 }}
              >
                {tab}
              </motion.button>
            ))}
          </nav>

          {filteredSaleProducts.length > 0 ? (
            <StaggerGrid className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
              {filteredSaleProducts.map(p => (
                <StaggerItem key={p.id}>
                  <ProductCard p={p} actions={actions} />
                </StaggerItem>
              ))}
            </StaggerGrid>
          ) : (
            <Empty
              title="No products in this category right now"
              copy="Browse all sale items or check another category."
              action={<button onClick={() => setActiveTab('All')} className={dark}>View all offers</button>}
            />
          )}
        </section>

        {/* Bundle section */}
        <RevealSection className="mt-12">
          <SectionHeading tag="Save more together" heading="Bundle deals" copy="Combine products for extra savings." />
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              {
                title: 'Mattress + Pillow Bundle',
                description: 'Any mattress paired with the Float Sleep Pillow. Add both to cart and use code SLEEP20 for 20% off the pillow.',
                image: photos(2),
                badge: 'SAVE 20% ON PILLOW',
                link: '/shop/Mattresses',
              },
              {
                title: 'Mattress + Protector Bundle',
                description: 'Protect your mattress from the first night. Use code REST10 at checkout for 10% off your whole order.',
                image: photos(4),
                badge: '10% OFF ENTIRE ORDER',
                link: '/shop/Mattresses',
              },
            ].map(bundle => (
              <motion.div
                key={bundle.title}
                className="group relative overflow-hidden rounded-2xl bg-ink text-white"
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.2 }}
              >
                <Photo src={bundle.image} alt="" className="absolute inset-0 size-full opacity-20" />
                <div className="relative p-6 sm:p-8">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold">{bundle.badge}</span>
                  <h3 className="mt-4 font-display text-xl font-extrabold">{bundle.title}</h3>
                  <p className="mt-2 text-sm text-[#e3e7eb]">{bundle.description}</p>
                  <Link to={bundle.link} className="mt-5 inline-flex items-center gap-2 text-sm font-bold hover:underline">
                    Shop now <Icon name="arrow" size={15} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </RevealSection>

        {/* FAQ about offers */}
        <RevealSection className="mt-10">
          <details className="rounded-xl border border-line bg-white px-5">
            <summary className="cursor-pointer py-4 font-bold">How do I apply a coupon code?</summary>
            <p className="pb-4 text-sm text-muted">Add your products to the cart, then enter the code in the coupon field on the cart page or at checkout. Discounts are applied before the order total is confirmed.</p>
          </details>
          <details className="mt-2 rounded-xl border border-line bg-white px-5">
            <summary className="cursor-pointer py-4 font-bold">Can I combine multiple coupon codes?</summary>
            <p className="pb-4 text-sm text-muted">Only one coupon code can be used per order. Choose the code that gives you the best saving for your basket.</p>
          </details>
          <details className="mt-2 rounded-xl border border-line bg-white px-5">
            <summary className="cursor-pointer py-4 font-bold">Do offers apply to all sizes?</summary>
            <p className="pb-4 text-sm text-muted">Yes — percentage discounts apply to all mattress sizes. Flat-off codes have the amount deducted from the order total regardless of size.</p>
          </details>
        </RevealSection>
      </main>
  )
}
