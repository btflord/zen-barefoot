import { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { productList, fmt } from '../data/products'
import { useSectionProgress } from '../hooks/useMotion'

const TAGS = { origin: 'All-rounder', kairos: 'Urban sneaker', socks: 'Pack of 2', soles: '3mm / 4mm' }

export default function Rail() {
  const [ref, progress] = useSectionProgress()
  const trackRef = useRef(null)
  const [maxShift, setMaxShift] = useState(0)

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current
      if (!track) return
      setMaxShift(Math.max(0, track.scrollWidth - window.innerWidth))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const shift = progress * maxShift

  return (
    <section className="rail" id="shop" ref={ref} style={{ height: '260svh' }}>
      <div className="rail-sticky">
        <div className="wrap rail-head">
          <h2>The line-up</h2>
          <span className="count">four essentials, zero compromise</span>
        </div>

        <div className="rail-track" ref={trackRef} style={{ transform: `translate3d(${-shift}px,0,0)` }}>
          {productList.map((p, i) => (
            <Link to={`/product/${p.slug}`} className="rail-card" key={p.slug}>
              <div className="rc-media">
                <img src={p.colors[0].images[0]} alt={p.name} loading="lazy" />
                <span className="rc-tag">{TAGS[p.slug]}</span>
                <span className="rc-idx">0{i + 1}</span>
              </div>
              <div className="rc-body">
                <h3>{p.name}</h3>
                <span className="rc-tl">{p.tagline}</span>
                <div className="rc-row">
                  <span className="rc-price"><s>{fmt(p.mrp)}</s>{fmt(p.price)}</span>
                  <span className="rc-go" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}

          {/* end card */}
          <div className="rail-card" style={{ display: 'grid', placeItems: 'center', background: 'var(--forest)', color: 'var(--bone)', minHeight: 420 }}>
            <div style={{ textAlign: 'center', padding: 30 }}>
              <div className="serif" style={{ fontSize: 24, color: 'var(--sand)' }}>that’s the whole catalogue.</div>
              <h3 style={{ fontSize: 34, margin: '10px 0 18px' }}>No filler.<br />Only essentials.</h3>
              <Link to="/product/origin" className="btn light">Start with Origin</Link>
            </div>
          </div>
        </div>

        <div className="rail-bar"><i style={{ width: `${progress * 100}%` }} /></div>
      </div>
    </section>
  )
}
