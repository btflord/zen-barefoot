import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { fmt } from '../data/products'

/**
 * Showcase — editorial hero card: numbered product carousel over a
 * ghost word, price box, and two rotating offer tiles below.
 */
const SLIDES = [
  {
    slug: 'origin', word: 'ORIGIN', cat: 'Barefoot trainer',
    title: ['THE', 'BAREFOOT', 'ORIGINAL'],
    desc: 'A stretch-knit upper contours to your foot with a wide, foot-shaped fit. Underfoot, 5mm of lab-tested rubber keeps you protected — and connected.',
    img: '/img/origin-white-side.png', blend: true,
    price: 4499, mrp: 5999,
    meta: ['0mm drop', '215g', '3 colours'],
    promoImg: '/img/origin-navy-angle.png', promoLine: 'Free stretch socks and carry bag in every box'
  },
  {
    slug: 'kairos', word: 'KAIROS', cat: 'Urban sneaker',
    title: ['THE', 'CITY', 'KAIROS'],
    desc: 'Vegan leather that looks sharp at the office and moves barefoot underneath. Non-marking gum sole — indoor courts approved.',
    img: '/img/kairos-sea-side.jpg', blend: true,
    price: 4999, mrp: 6999,
    meta: ['Vegan leather', 'Non-marking', '3 colours'],
    promoImg: '/img/kairos-sea-angle.jpg', promoLine: 'Crease-resistant vegan leather, built for daily wear'
  },
  {
    slug: 'socks', word: 'SOCKS', cat: 'Super stretch · pack of 2',
    title: ['THE', 'SUPER', 'STRETCH'],
    desc: 'Ankle socks that hold the arch and free the toes. A cotton–spandex knit made for workouts, long runs and every day in between.',
    img: '/img/socks-hero.jpg', blend: false,
    price: 449, mrp: 599,
    meta: ['UK3 – UK9', 'Pack of 2', 'Machine washable'],
    promoImg: '/img/socks-2.jpg', promoLine: 'One stretch size fits UK3 through UK9'
  },
  {
    slug: 'soles', word: 'SOLES', cat: 'Reground insoles',
    title: ['THE', 'REGROUND', 'INSOLE'],
    desc: 'Thin, flat, 98% recycled insoles — the default in every Zen shoe. Pick 3mm for maximum ground feel or 4mm for a touch more cushion.',
    img: '/img/soles-hero.jpg', blend: false,
    price: 199, mrp: 249,
    meta: ['3mm / 4mm', '98% recycled', 'Fits all Zen shoes'],
    promoImg: '/img/soles-2.jpg', promoLine: 'Swap-in freshness for your favourite pair'
  }
]

const Arrow = () => (
  <svg width="42" height="12" viewBox="0 0 42 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <line x1="0" y1="6" x2="39" y2="6" /><path d="M34 1l6 5-6 5" fill="none" strokeLinejoin="round" />
  </svg>
)

const SOCIALS = [
  { label: 'Instagram', d: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5.5A4.5 4.5 0 1 0 16.5 12 4.5 4.5 0 0 0 12 7.5zm5.6-1.2a1 1 0 1 0 1 1 1 1 0 0 0-1-1z' },
  { label: 'Facebook', d: 'M14 2h3v4h-3c-.6 0-1 .4-1 1v3h4l-.5 4H13v8H9v-8H6v-4h3V7a5 5 0 0 1 5-5z' },
  { label: 'YouTube', d: 'M22 8.2a3 3 0 0 0-2.1-2.1C18 5.5 12 5.5 12 5.5s-6 0-7.9.6A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.6 7.9.6 7.9.6s6 0 7.9-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 22.4 12 31 31 0 0 0 22 8.2zM10 15V9l5.2 3z' },
  { label: 'Pinterest', d: 'M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 .1-2.9l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.5 1.9-2.5.9 0 1.3.7 1.3 1.5 0 .9-.6 2.2-.9 3.5-.2 1 .5 1.9 1.6 1.9 1.9 0 3.3-2 3.3-4.9 0-2.6-1.8-4.4-4.5-4.4a4.7 4.7 0 0 0-4.9 4.7c0 .9.4 1.9.8 2.4a.3.3 0 0 1 .1.3l-.3 1.2c0 .2-.2.3-.4.2-1.4-.7-2.3-2.7-2.3-4.4 0-3.6 2.6-6.9 7.5-6.9 3.9 0 7 2.8 7 6.6 0 3.9-2.5 7.1-5.9 7.1-1.2 0-2.3-.6-2.6-1.3l-.7 2.7a12 12 0 0 1-1.4 3A10 10 0 1 0 12 2z' }
]

export default function Showcase() {
  const [idx, setIdx] = useState(0)
  const [paused, setPaused] = useState(false)
  const timer = useRef(0)
  const nav = useNavigate()
  const s = SLIDES[idx]

  useEffect(() => {
    if (paused) return
    timer.current = setInterval(() => setIdx((i) => (i + 1) % SLIDES.length), 5500)
    return () => clearInterval(timer.current)
  }, [paused, idx])

  const promos = [SLIDES[(idx + 1) % SLIDES.length], SLIDES[(idx + 2) % SLIDES.length]]

  return (
    <section className="showcase" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="sc-bgstrip" aria-hidden="true"><img src="/img/lifestyle-origin.jpg" alt="" /></div>

      <div className="sc-card">
        <div className="sc-top">
          <div className="sc-social" aria-label="Social links">
            {SOCIALS.map((so) => (
              <a key={so.label} href="#" aria-label={so.label}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d={so.d} /></svg>
              </a>
            ))}
          </div>

          <div className="sc-media">
            <span key={'g' + idx} className="sc-ghost">{s.word}</span>
            <Link key={'i' + idx} to={`/product/${s.slug}`} className={`sc-img ${s.blend ? 'blend' : 'framed'}`}>
              <img src={s.img} alt={`Zen ${s.word.toLowerCase()}`} fetchpriority={idx === 0 ? 'high' : undefined} />
            </Link>
          </div>

          <div className="sc-info" key={'t' + idx}>
            <span className="sc-cat">{s.cat}</span>
            <h1>
              {s.title.map((line, i) => <span className="the" key={i}>{line}</span>)}
            </h1>
            <p>{s.desc}</p>
            <Link to={`/product/${s.slug}`} className="price-box">
              <span>{fmt(s.price)}</span>
              <Arrow />
            </Link>
            <div className="sc-meta-row">
              {s.meta.map((m) => <span key={m}>{m}</span>)}
            </div>
          </div>

          <div className="sc-pager" role="tablist" aria-label="Products">
            {SLIDES.map((sl, i) => (
              <button key={sl.slug} className={i === idx ? 'on' : ''} onClick={() => setIdx(i)}
                role="tab" aria-selected={i === idx} aria-label={sl.word}>
                {i + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="sc-promos">
          {promos.map((p) => (
            <button className="sc-promo" key={p.slug} onClick={() => nav(`/product/${p.slug}`)}>
              <span className="pm-tile"><img src={p.promoImg} alt="" loading="lazy" /></span>
              <span className="pm-panel">
                <h3>Zen {p.word}</h3>
                <span className="pm-line">{p.promoLine}</span>
                <span className="pm-row">{fmt(p.price)} <Arrow /></span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
