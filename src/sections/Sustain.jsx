import { useEffect, useRef, useState } from 'react'
import { SealSVG } from '../components/Svgs'
import { useReveal } from '../hooks/useMotion'

/** Counts up when scrolled into view. */
function Counter({ to, suffix = '', duration = 1400 }) {
  const ref = useRef(null)
  const [val, setVal] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const step = (t) => {
        const p = Math.min(1, (t - t0) / duration)
        setVal(Math.round(to * (1 - Math.pow(1 - p, 3))))
        if (p < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    }, { threshold: 0.5 })
    io.observe(el)
    return () => io.disconnect()
  }, [to, duration])
  return <b ref={ref}>{val}{suffix}</b>
}

export default function Sustain() {
  const rv = useReveal()
  return (
    <section className="sustain" id="sustain">
      <div className="wrap sustain-grid rv" ref={rv}>
        <div className="su-copy">
          <span className="kicker">Lighter on the planet</span>
          <h2>Recycled where<br />it <em>counts</em></h2>
          <p>
            Insoles die-cut from 98% recycled PU foam. Laces spun from 100% RPET.
            Cruelty-free materials across the range, manufactured at partner
            factories in India — and every order ships with flower seeds to sow.
          </p>
          <div className="su-stats">
            <div className="su-stat"><Counter to={98} suffix="%" /><span>Recycled insole foam</span></div>
            <div className="su-stat"><Counter to={100} suffix="%" /><span>RPET laces</span></div>
            <div className="su-stat"><Counter to={0} suffix=" animals" /><span>Harmed, ever</span></div>
            <div className="su-stat"><Counter to={100} suffix="%" /><span>Designed in India</span></div>
          </div>
        </div>
        <div className="su-seal" aria-hidden="true">
          <SealSVG />
          <img className="seal-mark" src="/img/brand-icon.png" alt="" style={{ filter: 'invert(1) brightness(1.7)' }} />
        </div>
      </div>
    </section>
  )
}
