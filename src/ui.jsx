import { useEffect, useRef, useState } from 'react'
import { BedDouble, Bath, Maximize, MapPin, ArrowUpRight } from 'lucide-react'
import { photos, money, EMAIL } from './data'

export function Img({ name, w = 1000, alt, ...rest }) {
  const [failed, setFailed] = useState(null)
  const src = failed === name ? `https://images.unsplash.com/photo-${photos[name]}?auto=format&fit=crop&w=${w}&q=75` : `/images/${name}.jpg`
  return <img src={src} alt={alt} onError={() => setFailed(name)} {...rest} />
}
export function Reveal({ children }) {
  const ref = useRef(null)
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { e.target.classList.add('in'); o.disconnect() } }, { threshold: 0.12 })
    o.observe(ref.current)
    return () => o.disconnect()
  }, [])
  return <div ref={ref} className="reveal">{children}</div>
}
export const Specs = ({ p }) => <ul className="specs">
  <li><BedDouble size={17} />{p.beds} beds</li><li><Bath size={17} />{p.baths} baths</li><li><Maximize size={17} />{p.area.toLocaleString()} sq ft</li>
</ul>
export const Card = ({ p }) => <Reveal><a className="card" href={`#/property/${p.id}`}>
  <div className="shot"><Img name={p.gallery[0]} alt={p.title} loading="lazy" /><span>{p.type}</span></div>
  <h3>{p.title}<ArrowUpRight /></h3><p><MapPin size={15} />{p.city}</p><b>{money(p.price)}</b><Specs p={p} />
</a></Reveal>

export function Inquiry({ subject }) {
  const [booking, setBooking] = useState(false)
  const [note, setNote] = useState('')
  const submit = e => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.target))
    const body = Object.entries(d).map(([k, v]) => `${k}: ${v}`).join('\n')
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent((booking ? 'Viewing: ' : 'Inquiry: ') + subject)}&body=${encodeURIComponent(body)}`
    setNote('Your email app should open. Press send there to complete your request.')
  }
  const today = new Date().toISOString().slice(0, 10)
  return <form className="form" onSubmit={submit}>
    <div className="tabs">{['Send inquiry', 'Book a viewing'].map((t, i) =>
      <button type="button" key={t} className={booking === !!i ? 'on' : ''} onClick={() => { setBooking(!!i); setNote('') }}>{t}</button>)}</div>
    <input name="Name" placeholder="Full name" aria-label="Full name" required minLength="2" />
    <input name="Email" type="email" placeholder="Email" aria-label="Email" required />
    <input name="Phone" type="tel" placeholder="Phone" aria-label="Phone" required pattern="[0-9+ ()\-]{7,}" />
    {booking && <div className="pair"><input name="Date" type="date" min={today} aria-label="Viewing date" required /><input name="Time" type="time" aria-label="Viewing time" required /></div>}
    <textarea name="Message" rows="4" placeholder="How can we help?" aria-label="Message" required />
    <button className="btn">{booking ? 'Request viewing' : 'Send inquiry'}</button>
    {note && <p role="status">{note}</p>}
  </form>
}
