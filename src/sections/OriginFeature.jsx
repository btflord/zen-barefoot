import { Link } from 'react-router-dom'
import { useParallax, useReveal } from '../hooks/useMotion'
import { products, fmt } from '../data/products'

export default function OriginFeature() {
  const px = useParallax()
  const rv = useReveal()
  const p = products.origin

  return (
    <section className="feat-origin" ref={px}>
      <div className="fo-word" data-speed="0.35">ORIGIN ORIGIN</div>
      <div className="wrap fo-grid">
        <div className="fo-media">
          <div className="fo-main" data-speed="0.15"><img src="/img/origin-white-side.png" alt="Zen Origin in White" loading="lazy" /></div>
          <div className="fo-float a" data-speed="0.55"><img src="/img/origin-navy-angle.png" alt="Zen Origin in Navy" loading="lazy" /></div>
          <div className="fo-float b" data-speed="0.8"><img src="/img/origin-black-sole.png" alt="Zen Origin outsole detail" loading="lazy" /></div>
        </div>

        <div className="fo-copy rv" ref={rv}>
          <span className="kicker">01 — The flagship</span>
          <h2>Origin.<br /><em>Move naturally.</em></h2>
          <p>{p.blurb}</p>

          <div className="fo-stats">
            <div className="fo-stat"><b>215<i>g</i></b><span>Featherweight</span></div>
            <div className="fo-stat"><b>5<i>mm</i></b><span>Ground feel</span></div>
            <div className="fo-stat"><b>0<i>mm</i></b><span>Heel drop</span></div>
          </div>

          <div className="fo-colors">
            <span>3 colours</span>
            {p.colors.map((c) => (
              <i key={c.name} title={c.name} style={{ width: 22, height: 22, borderRadius: '50%', background: c.hex, boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.15)' }} />
            ))}
          </div>

          <Link to="/product/origin" className="btn">
            {fmt(p.price)} — Shop Origin <span className="arr">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
