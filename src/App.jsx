import { useEffect, useState } from 'react'
import { Menu, X, Instagram, Linkedin, Facebook, Phone, Mail, MapPin } from 'lucide-react'
import { properties, EMAIL } from './data'
import { Home, Detail } from './pages'

const links = [['featured', 'Featured'], ['collection', 'Properties'], ['about', 'About'], ['agents', 'Agents'], ['contact', 'Contact']]

export default function App() {
  const [hash, setHash] = useState(window.location.hash)
  const [target, setTarget] = useState(null)
  const [open, setOpen] = useState(false)
  const property = properties.find(p => hash === `#/property/${p.id}`)
  useEffect(() => {
    const change = () => { setHash(window.location.hash); window.scrollTo({ top: 0, behavior: 'instant' }) }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  useEffect(() => {
    if (!target || property) return
    if (target === 'top') window.scrollTo({ top: 0, behavior: 'smooth' })
    else document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' })
    setTarget(null)
  }, [target, property])
  const go = id => { setOpen(false); setTarget(id); if (property) window.location.hash = '/' }
  const nav = links.map(([id, label]) => <button key={id} onClick={() => go(id)}>{label}</button>)
  const logo = <button className="logo" onClick={() => go('top')}>AURELIA</button>
  return <>
    <header>{logo}
      <nav className={open ? 'open' : ''}>{nav}</nav>
      <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
    </header>
    <main key={hash} className="page">{property ? <Detail p={property} /> : <Home go={go} />}</main>
    <footer><div className="wrap grid">
      <div>{logo}<p>Exceptional property, personal advice.</p>
        <div className="social">{[[Instagram, 'instagram'], [Linkedin, 'linkedin'], [Facebook, 'facebook']].map(([I, s]) => <a key={s} href={`https://www.${s}.com`} target="_blank" rel="noreferrer" aria-label={s}><I /></a>)}</div></div>
      <div className="col">{nav}</div>
      <div className="col"><a href={`mailto:${EMAIL}`}><Mail size={16} />{EMAIL}</a><a href="tel:+97140000000"><Phone size={16} />+971 4 000 0000</a><p><MapPin size={16} />Downtown Dubai</p></div>
    </div></footer>
  </>
}
