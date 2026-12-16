import { shell, dark, outline, textLink, eyebrow, title, Icon, Photo, Link, Crumbs } from '../components/primitives'
import { guides } from '../data/products'
import { usePageTitle } from '../hooks/usePageTitle'

export function Guide({ id }: { id: string }) {
  usePageTitle('Sleep Journal')
  const guide = guides.find(g => g.id === id) || guides[0]
  const others = guides.filter(g => g.id !== id)

  return (
    <main className={`${shell} pb-14`}>
      <Crumbs current={guide.title} parent={['Sleep journal', '/guide/firmness']} />

      <article className="mx-auto max-w-3xl">
        <Photo src={guide.image} alt="" className="aspect-[2.1] w-full rounded-2xl" eager />
        <p className={`${eyebrow} mt-5`}>{guide.label}</p>
        <h1 className={`${title} mt-2`}>{guide.title}</h1>
        <p className="mt-1 text-sm text-muted">{guide.readTime}</p>
        <p className="mt-5 text-lg leading-relaxed text-muted">{guide.text}</p>

        {/* CTA */}
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/quiz" className={dark}>Try the mattress finder <Icon name="arrow" size={16} /></Link>
          <Link to="/shop/Mattresses" className={outline}>Shop mattresses</Link>
        </div>
      </article>

      {/* More guides */}
      <section className="mt-12">
        <h2 className="mb-4 font-display text-2xl font-extrabold">More from the sleep journal</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {others.map(g => (
            <Link key={g.id} to={`/guide/${g.id}`} className="group overflow-hidden rounded-xl border border-line bg-white">
              <Photo src={g.image} alt="" className="aspect-[1.9] w-full" />
              <div className="p-4 sm:p-5">
                <p className={eyebrow}>{g.label}</p>
                <h3 className="mt-2 font-display text-base font-extrabold group-hover:underline">{g.title}</h3>
                <p className="mt-1 text-xs text-muted">{g.readTime}</p>
                <span className="mt-3 inline-flex gap-2 text-sm font-bold">Read article <Icon name="arrow" size={16} /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
