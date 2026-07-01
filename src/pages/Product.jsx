import { useEffect, useMemo, useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { products, fmt } from '../data/products'
import { Accordion, Swatches, SizePicker } from '../components/Controls'
import Marquee from '../components/Marquee'
import { useCart } from '../cart'
import { useReveal } from '../hooks/useMotion'

export default function Product() {
  const { slug } = useParams()
  const p = products[slug]
  if (!p) return <Navigate to="/" replace />
  return <Pdp key={slug} p={p} />
}

function Pdp({ p }) {
  const [color, setColor] = useState(0)
  const [img, setImg] = useState(0)
  const [size, setSize] = useState(null)
  const [shake, setShake] = useState(false)
  const [barVisible, setBarVisible] = useState(false)
  const { add } = useCart()
  const rvFaq = useReveal()
  const rvX = useReveal()

  const c = p.colors[color]
  const gallery = c.images
  const off = Math.round((1 - p.price / p.mrp) * 100)
  const needsSize = p.kind === 'shoe' || p.slug === 'soles'

  useEffect(() => { setImg(0) }, [color])
  useEffect(() => {
    const on = () => setBarVisible(window.scrollY > 420)
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const addToCart = () => {
    if (needsSize && !size) {
      setShake(true)
      setTimeout(() => setShake(false), 500)
      document.getElementById('size-block')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    add({ slug: p.slug, name: p.name, price: p.price, color: c.name, size, image: gallery[0] })
  }

  const accItems = useMemo(() => ([
    {
      title: 'Product information',
      body: p.specs.map((s, i) => <div className="spec-block" key={i}><b>{s.title}</b>{s.body}</div>)
    },
    {
      title: 'Materials used',
      body: (
        <table><tbody>
          {p.materials.map(([k, v]) => <tr key={k}><td>{k}</td><td>{v}</td></tr>)}
        </tbody></table>
      )
    },
    {
      title: 'Delivery & returns',
      body: (
        <>
          <p>Free delivery across India — your order reaches you in 3–5 days (up to 8 for remote pins).</p>
          <p>7-day no-questions exchange &amp; return after delivery. Wear them, try them, keep the tag intact. Mail <b>hello@zenbarefoot.com</b> with your Order ID — we reply within 24 hours.</p>
        </>
      )
    },
    { title: 'Care', body: p.care.map((line, i) => <p key={i}>{line}</p>) },
    { title: 'In the box', body: <ul style={{ paddingLeft: 18 }}>{p.box.map((b) => <li key={b}>{b}</li>)}</ul> }
  ]), [p])

  const xs = products[p.crossSell.slug]

  return (
    <main className={`pdp ${p.theme === 'dark' ? 'theme-dark' : ''}`}>
      <div className="wrap">
        <nav className="pdp-crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / <Link to="/#shop">Shop</Link> / <span>{p.name}</span>
        </nav>

        <div className="pdp-grid">
          {/* ------- gallery ------- */}
          <div className="pdp-gallery">
            <div className="pdp-thumbs">
              {gallery.map((src, i) => (
                <button key={src} className={i === img ? 'sel' : ''} onClick={() => setImg(i)} aria-label={`Image ${i + 1}`}>
                  <img src={src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
            <div className="pdp-main">
              <span className="pdp-off">-{off}%</span>
              <img key={c.name + img} className="swapping" src={gallery[img]} alt={`${p.name} — ${c.name}`} />
            </div>
          </div>

          {/* ------- buy column ------- */}
          <div className="pdp-buy">
            <h1>{p.name}</h1>
            <div className="pdp-series">{p.series} — {p.tagline}</div>

            <div className="pdp-price">
              <b>{fmt(p.price)}</b><s>{fmt(p.mrp)}</s><span className="save">SAVE {off}%</span>
            </div>
            <div className="pdp-tax">Taxes included · Free shipping across India</div>

            <p className="pdp-blurb">{p.blurb}</p>

            <div className="pdp-hl">
              {p.highlights.map((h) => (
                <div key={h.k}><span>{h.k}</span><b>{h.v}</b></div>
              ))}
            </div>

            <div className="pdp-label">Colour <span>{c.name}</span></div>
            <Swatches colors={p.colors} selected={color} onSelect={setColor} />

            <div id="size-block" style={shake ? { animation: 'shake 0.4s' } : undefined}>
              <div className="pdp-label" style={{ marginTop: 26 }}>
                {needsSize ? 'Size' : 'Fit'} <span>{needsSize ? (size || 'Select a size') : p.sizes[0]}</span>
              </div>
              {needsSize
                ? <SizePicker sizes={p.sizes} selected={size} onSelect={setSize} />
                : <div className="size-note">One stretchy size — fits {p.sizes[0]}.</div>}
              {needsSize && <div className="size-note">Zen sizes run true — check the sizing guide if between sizes.</div>}
            </div>

            <div className="pdp-ctas">
              <button className="btn" onClick={addToCart}>Add to cart <span className="arr">→</span></button>
              <button className={`btn ${p.theme === 'dark' ? 'zen' : 'sand'}`} onClick={addToCart}>Buy it now</button>
            </div>

            <div className="pdp-promo">Use code <b>SHARKY5</b> for 5% off</div>

            <ul className="pdp-usp">
              <li><Link to="/returns" style={{ textDecoration: 'underline', textUnderlineOffset: 3 }}>No-questions 7-day exchange &amp; return</Link></li>
              <li>Free shipping across India · delivery in 3–5 days</li>
              <li>Cruelty-free · recycled materials</li>
            </ul>

            <Accordion items={accItems} />
          </div>
        </div>
      </div>

      {/* ------- badges ticker ------- */}
      <div className={`strip ${p.theme === 'dark' ? 'strip-neon' : ''}`} style={{ transform: 'none' }}>
        <Marquee items={p.highlights.map((h) => `${h.k}: ${h.v}`).concat(['Zen Barefoot®'])} speed={24} />
      </div>

      {/* ------- FAQ ------- */}
      <section className="pdp-faq">
        <div className="wrap rv" ref={rvFaq}>
          <h2>Frequently <em>asked</em></h2>
          <div className="faq-grid">
            <Accordion single={false} defaultOpen={-1} items={p.faqs.map((f) => ({ title: f.q, body: <p>{f.a}</p> }))} />
          </div>
        </div>
      </section>

      {/* ------- cross-sell ------- */}
      <section className="pdp-cross">
        <div className="wrap xs-grid rv" ref={rvX}>
          <div className="xs-media">
            <img src={xs.colors[0].images[0]} alt={xs.name} loading="lazy" />
          </div>
          <div>
            <span className="kicker" style={{ color: 'var(--forest)' }}>{p.crossSell.line}</span>
            <h2>{xs.name}</h2>
            <div className="serif-line">{p.crossSell.pitch}</div>
            <div style={{ marginTop: 26 }}>
              <Link to={`/product/${xs.slug}`} className="btn">{fmt(xs.price)} — View {xs.name.split(' ')[0]} <span className="arr">→</span></Link>
            </div>
          </div>
        </div>
      </section>

      {/* ------- mobile buy bar ------- */}
      <div className={`buybar ${barVisible ? 'show' : ''}`}>
        <div><b>{p.name}</b><div className="bb-price">{fmt(p.price)} · {c.name}</div></div>
        <button onClick={addToCart}>ADD TO CART</button>
      </div>
    </main>
  )
}
