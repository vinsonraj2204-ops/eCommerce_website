import { useState } from 'react'
import { shell, btn, field, textLink, Icon, Logo, Link } from './primitives'
import { catalogue, pathFor } from '../data/products'

export function Footer() {
  const [subscribed, setSubscribed] = useState(false)

  return (
    <footer className="bg-ink text-white">
      {/* Newsletter */}
      <div className={`${shell} flex flex-wrap items-center justify-between gap-5 border-b border-white/20 py-9`}>
        <div>
          <p className="text-sm font-bold tracking-widest text-[#f0c4ad] uppercase">The Restwell letter</p>
          <h2 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">Good nights, straight to your inbox.</h2>
          <p className="mt-2 text-[#e3e7eb]">Sleep tips, new launches and offers worth opening.</p>
        </div>
        <form
          onSubmit={e => { e.preventDefault(); setSubscribed(true) }}
          className="w-full max-w-sm"
        >
          <div className="flex flex-wrap gap-2 sm:flex-nowrap">
            <input
              type="email"
              required
              aria-label="Newsletter email"
              placeholder="Your email address"
              className={`${field} min-w-0 flex-1`}
            />
            <button className={`${btn} bg-[#e8c4ae] text-ink hover:bg-white`}>Subscribe</button>
          </div>
          {subscribed && <p role="status" className="mt-2 text-sm text-white">Thanks! You're on the list for this demo session.</p>}
        </form>
      </div>

      {/* Links grid */}
      <div className={`${shell} grid grid-cols-2 gap-6 py-9 md:grid-cols-4`}>
        <div className="col-span-2 md:col-span-1">
          <Logo inverted />
          <p className="mt-3 max-w-60 text-sm leading-relaxed text-[#e3e7eb]">Thoughtfully designed sleep essentials for Indian homes.</p>
          <div className="mt-4 flex gap-3">
            {(['instagram', 'facebook', 'twitter'] as const).map(s => (
              <a key={s} href="#/" aria-label={`Follow on ${s}`}
                className="grid size-9 place-items-center rounded-full border border-white/20 text-white/60 hover:border-white/50 hover:text-white">
                <Icon name="zap" size={14} />
              </a>
            ))}
          </div>
        </div>
        {[
          ['Shop', [['Mattresses', catalogue], ['Beds & frames', pathFor('Beds')], ['Pillows', pathFor('Pillows')], ['Mattress Protectors', pathFor('Mattress Protectors')], ['Sleep accessories', pathFor('Sleep Accessories')]]],
          ['Customer care', [['Contact us', '/support'], ['Track your order', '/track'], ['Returns & exchanges', '/support/returns'], ['Warranty', '/support/warranty'], ['FAQ', '/faq']]],
          ['Discover', [['Mattress finder', '/quiz'], ['Sleep journal', '/guide/firmness'], ['My account', '/account'], ['Offers', '/shop/Offers'], ['About Restwell', '/support']]],
        ].map(([heading, links]) => (
          <div key={String(heading)}>
            <h3 className="mb-3 font-display font-extrabold">{heading}</h3>
            {(links as string[][]).map(([label, to]) => (
              <Link key={label} to={to} className="flex min-h-10 w-fit items-center text-sm text-[#e3e7eb] hover:underline">{label}</Link>
            ))}
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className={`${shell} flex flex-wrap items-center justify-between gap-x-5 border-t border-white/20 py-4 text-sm text-[#e3e7eb]`}>
        <p>© {new Date().getFullYear()} Restwell. Storefront prototype.</p>
        <div className="flex flex-wrap gap-x-4">
          <Link to="/support/privacy" className={textLink}>Privacy</Link>
          <Link to="/support/terms" className={textLink}>Terms</Link>
          <Link to="/support/social" className={textLink}>Social</Link>
        </div>
      </div>
    </footer>
  )
}
