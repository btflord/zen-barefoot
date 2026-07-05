import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { productList, fmt } from '../data/products'
import { useCart } from '../cart'

export default function Nav() {
  const [solid, setSolid] = useState(false)
  const [menu, setMenu] = useState(false)
  const { count, setOpen } = useCart()
  const loc = useLocation()

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => { setMenu(false) }, [loc.pathname])

  // dark hero pages need light nav text while transparent
  const onDark = ['/product/socks', '/product/soles', '/research'].some((p) => loc.pathname.startsWith(p))

  return (
    <>
      <header className={`nav ${solid ? 'solid' : ''} ${onDark ? 'on-dark' : ''}`}>
        <div className="wrap nav-inner">
          <Link to="/" className="nav-logo" aria-label="Zen Barefoot home">
            <img src="/img/brand-icon.png" alt="" />
            ZEN BAREFOOT<span style={{ fontSize: 11, verticalAlign: 'top' }}>®</span>
          </Link>

          <nav className="nav-links" aria-label="Primary">
            <div className="drop">
              <button>Shop <span style={{ fontSize: 9 }}>▼</span></button>
              <div className="mega">
                {productList.map((p) => (
                  <Link key={p.slug} to={`/product/${p.slug}`}>
                    <span className="thumb"><img src={p.colors[0].images[0]} alt={p.name} loading="lazy" /></span>
                    <span className="t-name">{p.name}</span>
                    <span className="t-price">{fmt(p.price)}</span>
                  </Link>
                ))}
              </div>
            </div>
            <a href="/#philosophy">Philosophy</a>
            <Link to="/about">Story</Link>
            <Link to="/research">Research</Link>
            <Link to="/returns">Returns</Link>
          </nav>

          <div className="nav-cta">
            <button className="cart-btn" onClick={() => setOpen(true)} aria-label={`Cart, ${count} items`}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 6h15l-1.5 9h-12z" /><path d="M6 6L5 3H2" /><circle cx="9" cy="20" r="1.6" /><circle cx="17" cy="20" r="1.6" />
              </svg>
              {count > 0 && <span className="cart-count">{count}</span>}
            </button>
            <button className="burger" onClick={() => setMenu(!menu)} aria-label="Menu">
              <svg width="18" height="14" viewBox="0 0 18 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="1" y1="2" x2="17" y2="2" /><line x1="1" y1="7" x2="17" y2="7" /><line x1="1" y1="12" x2="17" y2="12" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu ${menu ? 'open' : ''}`}>
        {productList.map((p) => (
          <Link key={p.slug} to={`/product/${p.slug}`} onClick={() => setMenu(false)}>
            {p.name}<span>{fmt(p.price)}</span>
          </Link>
        ))}
        <Link to="/about" onClick={() => setMenu(false)}>Story<span>how it started</span></Link>
        <Link to="/research" onClick={() => setMenu(false)}>Research<span>the science</span></Link>
        <Link to="/returns" onClick={() => setMenu(false)}>Returns<span>we'll sort it</span></Link>
      </div>
    </>
  )
}
