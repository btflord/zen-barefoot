import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useReveal } from '../hooks/useMotion'

/**
 * SharkTank — "As seen on Shark Tank India, Season 5" band.
 * Uses the brand's own stage still + badge, and makes the SHARKY5
 * code (their live Shark Tank offer) a click-to-copy element.
 */
export default function SharkTank() {
  const rv = useReveal()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try { await navigator.clipboard.writeText('SHARKY5') } catch { /* clipboard blocked — label still shows the code */ }
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <section className="shark">
      <div className="wrap sk-grid rv" ref={rv}>
        <div className="sk-copy">
          <span className="kicker">National television</span>
          <h2>As seen on<br /><em>Shark Tank India</em></h2>
          <p>
            Zen Barefoot pitched barefoot movement on Season 5 of Shark Tank
            India — putting healthier feet in front of the country's toughest
            panel, and in front of millions of living rooms.
          </p>

          <button className={`sk-code ${copied ? 'copied' : ''}`} onClick={copy} aria-label="Copy code SHARKY5">
            <span className="sk-code-label">Shark Tank offer · 5% off site-wide</span>
            <span className="sk-code-value">SHARKY5</span>
            <span className="sk-code-hint">{copied ? 'Copied to clipboard' : 'Click to copy'}</span>
          </button>

          <div>
            <Link to="/product/origin" className="btn sand">Shop the pitch favourites <span className="arr">→</span></Link>
          </div>
        </div>

        <figure className="sk-media">
          <img src="/img/shark-tank.jpg" alt="Zen Barefoot founders pitching on the Shark Tank India stage" loading="lazy" />
          <figcaption>Shark Tank India · Season 5</figcaption>
          <img className="sk-badge" src="/img/as-seen-on.png" alt="As seen on Shark Tank India" loading="lazy" />
        </figure>
      </div>
    </section>
  )
}
