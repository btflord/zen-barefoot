import { Link } from 'react-router-dom'
import { productList } from '../data/products'
import { useReveal } from '../hooks/useMotion'

export default function Footer() {
  const rv = useReveal()
  return (
    <footer className="footer">
      <div className="wrap footer-cta rv" ref={rv}>
        <h2>Ready to <em>feel</em> the ground?</h2>
        <p>Free shipping across India · 7-day no-questions exchange · Delivery in 3–5 days.</p>
        <Link to="/product/origin" className="btn sand">Shop Zen Origin <span className="arr">→</span></Link>

        <div className="footer-grid">
          <div className="footer-brand" style={{ textAlign: 'left' }}>
            <div className="nav-logo"><img src="/img/brand-icon.png" alt="" style={{ filter: 'invert(1) brightness(1.8)' }} />ZEN BAREFOOT®</div>
            <p>Minimalist barefoot footwear, designed and made in India. Wide toe box. Zero drop. Thin soles. Move naturally.</p>
            <div className="newsletter">
              <input placeholder="Email for drops & restocks" aria-label="Email" />
              <button>JOIN</button>
            </div>
          </div>
          <div style={{ textAlign: 'left' }}>
            <h4>Shop</h4>
            {productList.map((p) => <Link key={p.slug} to={`/product/${p.slug}`}>{p.name.charAt(0) + p.name.slice(1).toLowerCase()}</Link>)}
          </div>
          <div style={{ textAlign: 'left' }}>
            <h4>Explore</h4>
            <Link to="/about">Our story</Link>
            <Link to="/research">Barefoot research</Link>
            <a href="/#philosophy">Barefoot philosophy</a>
            <a href="/#details">Craft &amp; details</a>
            <a href="/#sustain">Sustainability</a>
          </div>
          <div style={{ textAlign: 'left' }}>
            <h4>Help</h4>
            <Link to="/returns">Returns &amp; exchange portal</Link>
            <a href="mailto:hello@zenbarefoot.com">hello@zenbarefoot.com</a>
            <a href="#">Sizing guide</a>
            <a href="#">Care instructions</a>
          </div>
        </div>

        <div className="footer-legal">
          <span>© 2026 Zen Barefoot® — Demo concept site for pitch purposes.</span>
          <span>Made in India 🇮🇳 · Cruelty free · 98% recycled insoles</span>
        </div>
      </div>
      <div className="footer-word" aria-hidden="true">ZEN<span>*</span>BAREFOOT</div>
    </footer>
  )
}
