import { Link } from 'react-router-dom'
import { products, fmt } from '../data/products'
import Marquee from '../components/Marquee'
import { useReveal, useTilt } from '../hooks/useMotion'

function TiltCard({ p, img }) {
  const { ref, onMove, onLeave } = useTilt(7)
  return (
    <Link to={`/product/${p.slug}`}>
      <div className="sg-card" ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}>
        <div className="sg-media"><img src={img} alt={p.name} loading="lazy" /></div>
        <div className="sg-body">
          <div>
            <h3>{p.name}</h3>
            <div className="sg-tl">{p.tagline}</div>
          </div>
          <div className="sg-price"><s>{fmt(p.mrp)}</s>{fmt(p.price)}</div>
        </div>
        <span className="sg-neon" />
      </div>
    </Link>
  )
}

export default function SoftGoods() {
  const rv = useReveal()
  return (
    <section className="softgoods">
      <div className="wrap rv" ref={rv}>
        <div className="sg-head">
          <span className="kicker" style={{ color: 'var(--zen)', justifyContent: 'center' }}>Under the shoe</span>
          <h2>The <em>quiet</em> essentials</h2>
          <p>What touches your foot matters as much as what touches the road.</p>
        </div>
        <div className="sg-grid">
          <TiltCard p={products.socks} img="/img/socks-hero.jpg" />
          <TiltCard p={products.soles} img="/img/soles-hero.jpg" />
        </div>
      </div>
      <div className="sg-marq">
        <Marquee
          speed={30}
          items={['Toes splay free', 'Arch-hug knit', '98% recycled insoles', '3mm or 4mm', 'Machine washable', 'UK3 – UK9']}
        />
      </div>
    </section>
  )
}
