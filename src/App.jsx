import { useEffect, useState } from 'react'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import Product from './pages/Product'
import About from './pages/About'
import Research from './pages/Research'
import Returns from './pages/Returns'
import { CartProvider, CartDrawer, CartToast } from './cart'
import { usePageProgress } from './hooks/useMotion'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) { el.scrollIntoView({ behavior: 'smooth' }); return }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

function ProgressBar() {
  const p = usePageProgress()
  return <div className="progress-bar" style={{ transform: `scaleX(${p})` }} />
}

function Loader() {
  const [gone, setGone] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setGone(true), 2400)
    return () => clearTimeout(t)
  }, [])
  if (gone) return null
  return (
    <div className="loader" aria-hidden="true">
      <div style={{ textAlign: 'center' }}>
        <img src="/img/brand-icon.png" alt="" style={{ margin: '0 auto' }} />
        <div className="word">Zen Barefoot</div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <CartProvider>
      <Loader />
      <ProgressBar />
      <ScrollManager />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:slug" element={<Product />} />
        <Route path="/about" element={<About />} />
        <Route path="/research" element={<Research />} />
        <Route path="/returns" element={<Returns />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
      <CartDrawer />
      <CartToast />
    </CartProvider>
  )
}
