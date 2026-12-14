import { useEffect, useState } from 'react'
import { Search, ChevronLeft, ChevronRight, X, ArrowLeft, Check, Quote, Mail } from 'lucide-react'
import { properties, agents, reviews, money, EMAIL } from './data'
import { Img, Reveal, Card, Specs, Inquiry } from './ui'

const none = { city: '', type: '', max: '' }
const uniq = key => [...new Set(properties.map(p => p[key]))]

export function Home({ go }) {
  const [draft, setDraft] = useState(none)
  const [filter, setFilter] = useState(none)
  const list = properties.filter(p => (!filter.city || p.city === filter.city) && (!filter.type || p.type === filter.type) && (!filter.max || p.price <= +filter.max))
  const select = (key, label, options) => <label>{label}
    <select value={draft[key]} onChange={e => setDraft({ ...draft, [key]: e.target.value })}>
      <option value="">Any</option>{options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
    </select></label>
  return <>
    <section className="hero">
      <Img name="villa" w={1900} alt="Luxury villa with pool" />
      <div className="wrap">
        <h1>Extraordinary homes, quietly found</h1>
        <p>Villas, penthouses, apartments and mansions in the world’s most desirable addresses.</p>
        <button className="btn" onClick={() => go('collection')}>View the collection</button>
        <form className="search" onSubmit={e => { e.preventDefault(); setFilter(draft); go('collection') }}>
          {select('city', 'Location', uniq('city').map(c => [c, c]))}
          {select('type', 'Property type', uniq('type').map(c => [c, c]))}
          {select('max', 'Maximum price', [2000000, 5000000, 10000000, 15000000].map(n => [n, money(n)]))}
          <button className="btn"><Search size={18} />Search</button>
        </form>
      </div>
    </section>
    <section id="featured" className="dark"><div className="wrap">
      <h2>Featured residence</h2>
      <Reveal><a className="feature" href="#/property/crown">
        <Img name="pool" w={1600} alt="Crown Ridge Mansion" loading="lazy" />
        <div><h3>Crown Ridge Mansion</h3><p>{properties[3].text}</p><b>{money(properties[3].price)}</b><span className="btn">Explore the estate</span></div>
      </a></Reveal>
    </div></section>
    <section id="collection"><div className="wrap">
      <h2>The collection</h2>
      <p role="status">{list.length} {list.length === 1 ? 'property' : 'properties'} <button className="link" onClick={() => { setDraft(none); setFilter(none) }}>Reset filters</button></p>
      <div className="grid">{list.map(p => <Card key={p.id} p={p} />)}</div>
      {!list.length && <p>No homes match these filters. Reset them or raise the maximum price.</p>}
    </div></section>
    <section id="about" className="ivory"><div className="wrap split">
      <Reveal><Img name="facade" alt="Contemporary residence" loading="lazy" /></Reveal>
      <Reveal><h2>About our house</h2><p>Aurelia Estates advises buyers and sellers of exceptional property. We keep the portfolio selective and the advice personal.</p>
        {['Private and off-market introductions', 'Honest valuation and negotiation', 'Support from first viewing to handover'].map(t => <p className="tick" key={t}><Check size={18} />{t}</p>)}</Reveal>
    </div></section>
    <section id="agents"><div className="wrap">
      <h2>Your advisors</h2>
      <div className="grid">{agents.map(([img, name, role]) => <Reveal key={name}><article className="agent">
        <div className="shot"><Img name={img} w={700} alt={name} loading="lazy" /></div><h3>{name}</h3><p>{role}</p>
        <a className="link" href={`mailto:${EMAIL}?subject=${encodeURIComponent('For ' + name)}`}><Mail size={16} />Contact {name.split(' ')[0]}</a>
      </article></Reveal>)}</div>
    </div></section>
    <section className="dark"><div className="wrap">
      <h2>Client words</h2>
      <div className="grid">{reviews.map(([q, n, r]) => <Reveal key={n}><figure><Quote /><blockquote>{q}</blockquote><figcaption>{n}, {r}</figcaption></figure></Reveal>)}</div>
    </div></section>
    <section id="contact" className="ivory"><div className="wrap split">
      <div><h2>Begin a private conversation</h2><p>Ask about a property, request a valuation or arrange a viewing.</p></div>
      <Inquiry subject="General" />
    </div></section>
  </>
}

export function Detail({ p }) {
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const move = d => setIndex(i => (i + d + p.gallery.length) % p.gallery.length)
  useEffect(() => {
    const key = e => { if (e.key === 'Escape') setOpen(false); if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1) }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [])
  const arrows = <><button className="arrow prev" onClick={() => move(-1)} aria-label="Previous photo"><ChevronLeft /></button>
    <button className="arrow next" onClick={() => move(1)} aria-label="Next photo"><ChevronRight /></button></>
  return <article className="detail"><div className="wrap">
    <a className="link" href="#/"><ArrowLeft size={16} />All properties</a>
    <h1>{p.title}</h1><p>{p.type} in {p.city}</p>
    <div className="stage"><button className="zoom" onClick={() => setOpen(true)} aria-label="Enlarge photo"><Img name={p.gallery[index]} w={1600} alt={`${p.title}, photo ${index + 1}`} /></button>{arrows}</div>
    <div className="thumbs">{p.gallery.map((g, i) => <button key={g} className={i === index ? 'on' : ''} onClick={() => setIndex(i)} aria-label={`Photo ${i + 1}`}><Img name={g} w={300} alt="" /></button>)}</div>
    <div className="split top">
      <div><h2>{money(p.price)}</h2><Specs p={p} /><p>{p.text}</p>
        <dl>{[['Reference', 'AE-' + p.id.toUpperCase()], ['Type', p.type], ['Location', p.city], ['Interior', p.area.toLocaleString() + ' sq ft'], ['Bedrooms', p.beds], ['Bathrooms', p.baths]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
      <Inquiry subject={p.title} />
    </div>
    <h2>You may also like</h2>
    <div className="grid">{properties.filter(x => x.id !== p.id).slice(0, 3).map(x => <Card key={x.id} p={x} />)}</div>
  </div>
  {open && <div className="lightbox" role="dialog" aria-modal="true"><Img name={p.gallery[index]} w={1900} alt={p.title} />{arrows}
    <button className="arrow close" onClick={() => setOpen(false)} aria-label="Close" autoFocus><X /></button></div>}
  </article>
}
