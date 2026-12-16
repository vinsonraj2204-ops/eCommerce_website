import { shell, dark, outline, textLink, eyebrow, title, Icon, Photo, Link, SectionHeading } from '../components/primitives'
import { ProductCard } from '../components/ProductCard'
import { RevealSection, StaggerGrid, StaggerItem, motion } from '../components/motion'
import { usePageTitle } from '../hooks/usePageTitle'
import { products, categoryTiles, testimonials, guides, perks, pathFor, productPath, catalogue } from '../data/products'
import type { CardActions } from '../types'

const hero = '/images/hero.webp'
const photos = (i: number) => `/images/category-${i}.webp`

function Review({ name, city, quote }: { name: string; city: string; quote: string }) {
  return (
    <article className="rounded-xl border border-line bg-white p-5 sm:p-6">
      <div aria-label="5 out of 5 stars" className="flex gap-1 text-clay">
        {Array.from({ length: 5 }, (_, i) => <Icon key={i} name="star" size={15} fill="currentColor" />)}
      </div>
      <p className="mt-3 leading-relaxed text-muted">"{quote}"</p>
      <p className="mt-4 text-sm font-bold">{name} <span className="font-normal text-muted">· {city}</span></p>
    </article>
  )
}

export function Home({ actions }: { actions: CardActions }) {
  usePageTitle('Better Sleep Starts Here')
  return (
    <>
      {/* Hero */}
      <section aria-labelledby="hero-heading" className="relative isolate min-h-[590px] overflow-hidden bg-[#d5c3a8] sm:min-h-[490px] lg:min-h-[525px]">
        <Photo src={hero} eager alt="Natural linen and warm sunlight in a softly furnished bedroom" className="absolute inset-0 -z-20 size-full object-[65%_center] sm:object-center" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#eee1ce_3%,#eee1cef2_28%,#eee1ce00_80%)] sm:bg-[linear-gradient(90deg,#eee2cfe8_0%,#eee2cfb5_32%,#eee2cf00_63%)]" />
        <div className={`${shell} flex min-h-[590px] items-start pt-12 sm:min-h-[490px] sm:items-center sm:py-10 lg:min-h-[525px]`}>
          <motion.div
            className="max-w-[540px]"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-[#795a46]/35 bg-[#f6ecdf]/75 px-3.5 py-1.5 text-sm font-bold text-clay">
              <Icon name="sparkle" size={15} /> THOUGHTFULLY MADE FOR BETTER REST
            </p>
            <h1 id="hero-heading" className="mt-5 font-display text-[clamp(3rem,5.2vw,5rem)] leading-[1.01] font-extrabold tracking-[-.07em]">Better Sleep<br />Starts Here.</h1>
            <p className="mt-5 max-w-[370px] text-base leading-relaxed text-[#413a32] sm:text-lg">Thoughtfully crafted mattresses and sleep essentials for deeper rest and brighter mornings.</p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              <Link to={catalogue} className={`${dark} sm:min-h-12`}>Shop Mattresses <Icon name="arrow" size={17} /></Link>
              <Link to="/#collections" className={`${outline} bg-[#f6ecdf]/75 sm:min-h-12`}>Explore Collection</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Perks bar */}
      <div className="border-b border-line bg-[#f5efe6]">
        <div className={`${shell} grid grid-cols-2 gap-y-4 py-5 md:grid-cols-4 md:gap-y-0 md:py-6`}>
          {perks.map(([icon, label, copy], i) => (
            <div key={label} className={`flex items-center gap-2.5 sm:gap-3.5 md:justify-center ${i ? 'md:border-l md:border-line' : ''}`}>
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#eae0d3] text-clay sm:size-11">
                <Icon name={icon} size={21} />
              </span>
              <div>
                <p className="text-sm font-bold">{label}</p>
                <p className="text-sm text-muted">{copy}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Category tiles */}
      <section className={`${shell} pt-12 pb-14 sm:pt-16 sm:pb-18`}>
        <SectionHeading tag="The Restwell collection" heading="Shop by Category" action={<Link to="/shop/All" className={textLink}>Explore all products <Icon name="arrow" size={17} /></Link>} />
        <div className="-mx-5 grid auto-cols-[45%] grid-flow-col gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:auto-cols-auto sm:grid-flow-row sm:grid-cols-5 sm:gap-4 sm:px-0 lg:gap-5">
          {categoryTiles.map(([name, copy, image]) => (
            <Link key={name} to={pathFor(name)} className="group overflow-hidden rounded-xl border border-line bg-white">
              <div className="overflow-hidden bg-sand">
                <Photo src={photos(image)} alt={name} className="aspect-[1.3] w-full transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div className="flex min-h-14 items-center justify-between gap-1 px-3 py-2.5 lg:px-4">
                <div>
                  <h3 className="font-display text-base font-extrabold">{name}</h3>
                  <p className="mt-0.5 hidden text-sm text-muted lg:block">{copy}</p>
                </div>
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-sand"><Icon name="arrow" size={14} /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured mattresses */}
      <section className="border-y border-line bg-[#f5efe6] py-14 sm:py-17">
        <div className={shell}>
          <RevealSection>
            <SectionHeading tag="Tried, tested, loved" heading="The sleep favourites" copy="Meet the mattresses our customers come back for." action={<Link to={catalogue} className={outline}>View all mattresses <Icon name="arrow" size={17} /></Link>} />
          </RevealSection>
          <StaggerGrid className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
            {products.slice(0, 3).map(p => (
              <StaggerItem key={p.id}><ProductCard p={p} actions={actions} compact /></StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Collections split */}
      <section id="collections" className={`${shell} grid gap-5 py-14 sm:grid-cols-2 sm:py-18`}>
        <div className="relative isolate flex min-h-72 flex-col justify-end overflow-hidden rounded-2xl bg-ink p-6 text-white sm:p-8">
          <Photo src={photos(1)} alt="Sunlit bedroom with an upholstered bed" className="absolute inset-0 -z-20 size-full" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#171a1e] via-[#171a1e]/65 to-transparent" />
          <p className="text-sm font-bold tracking-widest uppercase">The bedroom edit</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight">A softer place to land.</h2>
          <Link to={pathFor('Beds')} className="mt-2 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-bold hover:underline">Shop beds and frames <Icon name="arrow" size={16} /></Link>
        </div>
        <div className="flex min-h-72 flex-col items-start justify-center rounded-2xl bg-ink p-6 text-white sm:p-9">
          <span className="mb-4 grid size-11 place-items-center rounded-full bg-white/15"><Icon name="sparkle" /></span>
          <p className="text-sm font-bold tracking-widest text-[#eac9b4] uppercase">The mattress finder</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight">Good sleep is personal.</h2>
          <p className="mt-2 text-[#f2e7dd]">Five quick questions to find your best fit.</p>
          <Link to="/quiz" className={`${dark} bg-paper text-ink hover:bg-sand mt-5`}>Find my mattress <Icon name="arrow" size={17} /></Link>
        </div>
      </section>

      {/* Why choose Restwell */}
      <section className={`${shell} pb-14 sm:pb-18`}>
        <SectionHeading tag="Rest easy" heading="Why choose Restwell?" center />
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {perks.map(([icon, label, copy]) => (
            <div className="rounded-xl border border-line bg-white p-4 sm:p-6" key={label}>
              <span className="text-clay"><Icon name={icon} /></span>
              <h3 className="mt-3 font-display font-extrabold">{label}</h3>
              <p className="mt-1 text-sm text-muted">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Technology strip */}
      <section className="bg-sand py-14">
        <div className={`${shell} grid items-center gap-7 md:grid-cols-2 lg:gap-14`}>
          <Photo src={photos(5)} alt="Detail of tailored mattress edges and quilted fabric" className="aspect-[1.55] w-full rounded-2xl" />
          <div>
            <p className={eyebrow}>Comfort, by design</p>
            <h2 className={`${title} mt-2`}>Better rest, layer by layer.</h2>
            <p className="mt-3 leading-relaxed text-muted">Breathable covers, responsive comfort foams and stable support cores work together to keep you comfortable as you move through the night.</p>
            <ul className="mt-5 grid gap-3">
              {['Breathable quilted cover', 'Comfort foam layer', 'Stable support core', 'Reinforced edge support'].map(item => (
                <li key={item} className="flex items-center gap-2 text-sm"><span className="text-moss"><Icon name="check" size={18} /></span>{item}</li>
              ))}
            </ul>
            <Link to={productPath('align')} className={`${textLink} mt-4 text-clay`}>Explore our mattress technology <Icon name="arrow" size={17} /></Link>
          </div>
        </div>
      </section>

      {/* More products */}
      <section className={`${shell} py-14 sm:py-18`}>
        <RevealSection>
          <SectionHeading tag="The full collection" heading="More sleep essentials" copy="Everything you need for a better bedroom." action={<Link to="/shop/All" className={outline}>Shop everything <Icon name="arrow" size={17} /></Link>} />
        </RevealSection>
        <StaggerGrid className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {products.filter(p => p.category !== 'Mattresses').slice(0, 8).map(p => (
            <StaggerItem key={p.id}><ProductCard p={p} actions={actions} compact /></StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* Testimonials */}
      <section className={`${shell} py-14 sm:py-18`}>
        <SectionHeading tag="Restwell stories" heading="Loved by real sleepers" center />
        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.slice(0, 6).map(([name, city, quote]) => (
            <Review key={name} name={name} city={city} quote={quote} />
          ))}
        </div>
      </section>

      {/* Sale CTA */}
      <section className={`${shell} pb-14`}>
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-[#e9dbcb] p-6 sm:px-10 sm:py-8">
          <div>
            <p className={eyebrow}>The sleep sale</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight">Better nights, better prices.</h2>
            <p className="mt-2 text-muted">Save up to 35% on selected sleep essentials.</p>
          </div>
          <Link to="/shop/Offers" className={dark}>Shop the offers <Icon name="arrow" size={17} /></Link>
        </div>
      </section>

      {/* Journal / Blog */}
      <section className={`${shell} pb-14 sm:pb-18`}>
        <SectionHeading tag="The sleep journal" heading="A little more rest" copy="Practical reading for more restful nights." />
        <div className="grid gap-4 sm:grid-cols-3">
          {guides.slice(0, 3).map(g => (
            <Link key={g.id} to={`/guide/${g.id}`} className="group overflow-hidden rounded-xl border border-line bg-white">
              <Photo src={g.image} alt="" className="aspect-[1.9] w-full" />
              <div className="p-4 sm:p-5">
                <p className={eyebrow}>{g.label}</p>
                <h3 className="mt-2 font-display text-lg font-extrabold group-hover:underline">{g.title}</h3>
                <p className="mt-1 text-xs text-muted">{g.readTime}</p>
                <span className="mt-3 inline-flex gap-2 text-sm font-bold">Read article <Icon name="arrow" size={16} /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
