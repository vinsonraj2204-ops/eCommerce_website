import { useState } from 'react'
import { shell, dark, outline, textLink, eyebrow, title, field, Icon, Link, Crumbs, Accordions } from '../components/primitives'
import { Modal } from '../components/Modal'
import { faq } from '../data/products'
import { usePageTitle } from '../hooks/usePageTitle'
type SupportProps = {
  section: string
  addTicket: (topic: string, message: string) => string
}

export function Support({ section, addTicket }: SupportProps) {
  usePageTitle('Customer Support')
  const [topic, setTopic] = useState(section === 'returns' ? 'Returns and exchanges' : section === 'warranty' ? 'Warranty' : 'General enquiry')
  const [message, setMessage] = useState('')
  const [result, setResult] = useState('')
  const [chat, setChat] = useState(false)
  const [chatInput, setChatInput] = useState('')
  const [conversation, setConversation] = useState<[string, string][]>([])

  const info = ({
    returns: ['Returns & exchanges', faq[0][1]],
    warranty: ['Warranty support', faq[2][1]],
    privacy: ['Privacy', 'This is a storefront prototype. Information entered here stays in this preview session and is not sent to a server. Use sample details.'],
    terms: ['Terms', 'Prices, policies, stock and delivery estimates are illustrative. No real orders are placed or payments accepted.'],
    social: ['Follow Restwell', 'Restwell is a concept brand. There are no official social profiles connected to this preview. Explore the Sleep Journal for more from the brand.'],
  } as Record<string, [string, string]>)[section]

  return (
    <main className={`${shell} pb-14`}>
      <Crumbs current={info?.[0] || 'Customer support'} />

      {/* Hero */}
      <div className="rounded-2xl bg-sand p-6 sm:p-10">
        <p className={eyebrow}>Restwell care</p>
        <h1 className={`${title} mt-2`}>{info?.[0] || 'How can we help?'}</h1>
        <p className="mt-3 max-w-2xl text-muted">{info?.[1] || 'Find answers about delivery, returns, warranties and choosing the right product.'}</p>
        {section === 'social' && <Link to="/guide/routine" className={textLink}>Read the Sleep Journal <Icon name="arrow" size={16} /></Link>}
      </div>

      {!['privacy', 'terms', 'social'].includes(section) && (
        <>
          {/* Sub nav */}
          <nav aria-label="Support topics" className="my-4 flex flex-wrap gap-2">
            {[['Contact us', '/support'], ['Returns & exchanges', '/support/returns'], ['Warranty support', '/support/warranty'], ['Track order', '/track'], ['FAQ', '/faq']].map(([name, path]) => (
              <Link key={path} className={outline} to={path}>{name}</Link>
            ))}
          </nav>

          <div className="grid items-start gap-5 lg:grid-cols-[1.2fr_1fr]">
            {/* FAQ */}
            <section>
              <h2 className="mb-3 font-display text-xl font-extrabold">Frequently asked questions</h2>
              <Accordions entries={faq} />
              <button className={`${outline} mt-4`} onClick={() => setChat(true)}>
                <Icon name="chat" size={19} /> Open demo chat
              </button>
            </section>

            {/* Contact form */}
            <form className="grid gap-3 rounded-xl border border-line bg-white p-5" onSubmit={e => {
              e.preventDefault()
              setResult(`Request ${addTicket(topic, message.trim())} was added to this session. Nothing was sent.`)
              setMessage('')
            }}>
              <h2 className="font-display text-xl font-extrabold">Contact customer care</h2>
              <p className="text-sm text-muted">Typical support hours: Monday–Saturday, 9 AM–6 PM IST.</p>

              {/* Contact info */}
              <div className="grid gap-2 rounded-lg bg-sand p-3 text-sm">
                {[['phone', '+91 1800 000 0000 (demo)'], ['mail', 'support@restwell.com (demo)'], ['map', 'Mumbai, India']].map(([icon, text]) => (
                  <div key={text} className="flex items-center gap-2 text-muted">
                    <Icon name={icon} size={15} />{text}
                  </div>
                ))}
              </div>

              <label className="grid gap-1.5 text-sm font-bold">
                Topic
                <select className={field} value={topic} onChange={e => setTopic(e.target.value)}>
                  {['General enquiry', 'Returns and exchanges', 'Warranty', 'Delivery', 'Product advice'].map(t => <option key={t}>{t}</option>)}
                </select>
              </label>
              <label className="grid gap-1.5 text-sm font-bold">
                How can we help?
                <textarea required minLength={4} className={`${field} min-h-24 font-normal`} value={message} onChange={e => setMessage(e.target.value)} />
              </label>
              <button className={dark}>Create demo request</button>
              {result && (
                <p className="text-sm text-moss" role="status">
                  {result} <Link to="/account/requests" className={textLink}>View requests</Link>
                </p>
              )}
            </form>
          </div>
        </>
      )}

      {/* Demo chat */}
      {chat && (
        <Modal title="Restwell demo chat" close={() => setChat(false)} side>
          <p className="rounded-lg bg-sand p-3 text-sm">Hi! Ask me about trial, delivery or warranty. This is an automated demo, not a live agent.</p>
          <div className="mt-3 grid gap-2" role="log" aria-label="Chat messages">
            {conversation.map(([request, reply], index) => (
              <div key={index} className="grid gap-2">
                <p className="ml-5 rounded-lg bg-ink p-3 text-sm break-words text-white">{request}</p>
                <p className="mr-5 rounded-lg bg-sand p-3 text-sm">{reply}</p>
              </div>
            ))}
          </div>
          <form className="mt-4 flex gap-2" onSubmit={e => {
            e.preventDefault()
            if (!chatInput.trim()) return
            const query = chatInput.toLowerCase()
            const reply = query.includes('warranty') ? faq[2][1]
              : query.includes('trial') || query.includes('return') ? faq[0][1]
                : query.includes('delivery') || query.includes('tracking') ? faq[3][1]
                  : query.includes('emi') || query.includes('payment') ? faq[7][1]
                    : 'For product or order help, create a demo support request using the contact form.'
            setConversation(prev => [...prev, [chatInput, reply]])
            setChatInput('')
          }}>
            <input className={field} aria-label="Chat message" placeholder="Type your message" value={chatInput} onChange={e => setChatInput(e.target.value)} />
            <button className={dark}>Send</button>
          </form>
        </Modal>
      )}
    </main>
  )
}
