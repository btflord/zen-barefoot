import { Link } from 'react-router-dom'
import { useParallax, useReveal } from '../hooks/useMotion'

export default function Story() {
  const px = useParallax()
  const rv = useReveal()
  return (
    <section className="story" ref={px}>
      <div className="story-bg" data-speed="-0.5">
        <img src="/img/lifestyle-origin.jpg" alt="Zen Kairos sneakers lined up on a city street" loading="lazy" />
      </div>
      <div className="story-inner rv" ref={rv}>
        <span className="kicker">Made for Indian roads</span>
        <h2>The city is<br />your <em>trail.</em></h2>
        <p>
          Lab-tested soles that shrug off cement, gravel and monsoon pavements.
          Free shipping across India, delivered in 3–5 days, with a no-questions
          7-day exchange.
        </p>
        <Link to="/product/kairos" className="btn sand">Walk it in Kairos <span className="arr">→</span></Link>
      </div>
    </section>
  )
}
