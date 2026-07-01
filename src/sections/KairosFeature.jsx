import { useState } from 'react'
import { Link } from 'react-router-dom'
import { products, fmt } from '../data/products'
import { Swatches } from '../components/Controls'
import { useReveal } from '../hooks/useMotion'

export default function KairosFeature() {
  const p = products.kairos
  const [sel, setSel] = useState(0)
  const [swap, setSwap] = useState(false)
  const rv = useReveal()

  const pick = (i) => {
    if (i === sel) return
    setSel(i)
    setSwap(false)
    requestAnimationFrame(() => requestAnimationFrame(() => setSwap(true)))
  }

  return (
    <section className="feat-kairos">
      <div className="wrap fk-grid rv" ref={rv}>
        <div className="fk-copy">
          <span className="kicker">02 — The urban sneaker</span>
          <h2>Kairos.<br /><em>Barefoot, dressed up.</em></h2>
          <p>{p.blurb}</p>

          <div style={{ marginTop: 26 }}>
            <div className="fk-swatches">
              <Swatches colors={p.colors} selected={sel} onSelect={pick} size={46} />
            </div>
            <div className="swatch-name">Colour — <b>{p.colors[sel].name}</b></div>
          </div>

          <Link to="/product/kairos" className="btn light">
            {fmt(p.price)} — Shop Kairos <span className="arr">→</span>
          </Link>

          <div className="fk-chips">
            {p.highlights.map((h) => (
              <span className="fk-chip" key={h.k}>{h.k} <b>{h.v}</b></span>
            ))}
          </div>
        </div>

        <div className="fk-stage">
          <div className="fk-disc" />
          <div className="fk-disc d2" />
          <img
            key={sel}
            className={`fk-shoe ${swap ? 'swap' : ''}`}
            src={p.colors[sel].images[0]}
            alt={`Zen Kairos in ${p.colors[sel].name}`}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
