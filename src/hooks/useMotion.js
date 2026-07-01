import { useEffect, useRef, useState, useCallback } from 'react'

// Respect users who prefer reduced motion.
export const prefersReduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * useReveal — adds `in` class when the element scrolls into view.
 * Usage: const ref = useReveal(); <div ref={ref} className="rv">…</div>
 */
export function useReveal(threshold = 0, once = true) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReduced()) { el.classList.add('in'); return }
    // threshold 0 + a bottom rootMargin means "fires once ~12% of the
    // viewport has been crossed" — robust for sections taller than the screen.
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            if (once) io.unobserve(e.target)
          } else if (!once) {
            e.target.classList.remove('in')
          }
        })
      },
      { threshold, rootMargin: '0px 0px -12% 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold, once])
  return ref
}

/**
 * useParallax — translates children based on scroll position.
 * Elements inside the returned ref with [data-speed] move at that
 * fraction of scroll delta relative to when the container is centred.
 */
export function useParallax() {
  const ref = useRef(null)
  useEffect(() => {
    const root = ref.current
    if (!root || prefersReduced()) return
    const layers = Array.from(root.querySelectorAll('[data-speed]'))
    if (!layers.length) return
    let raf = 0
    const tick = () => {
      raf = 0
      const r = root.getBoundingClientRect()
      const vh = window.innerHeight
      // progress: 0 when container's centre enters bottom, 1 at top
      const p = (vh - r.top) / (vh + r.height)
      const delta = (p - 0.5) * 2 // -1 .. 1
      layers.forEach((el) => {
        const s = parseFloat(el.dataset.speed || '0')
        el.style.transform = `translate3d(0, ${(-delta * s * 100).toFixed(2)}px, 0)`
      })
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick) }
    tick()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])
  return ref
}

/**
 * useSectionProgress — returns a ref + progress (0..1) of how far the
 * user has scrolled through a tall "pinned" section. Drives scroll-
 * choreographed scenes (exploded shoe, horizontal rail, philosophy).
 */
export function useSectionProgress() {
  const ref = useRef(null)
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const tick = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const total = r.height - window.innerHeight
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0
      setProgress(p)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick) }
    tick()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])
  return [ref, progress]
}

/**
 * useTilt — 3D tilt following the pointer. Returns handlers + style ref.
 */
export function useTilt(max = 10) {
  const ref = useRef(null)
  const onMove = useCallback((e) => {
    const el = ref.current
    if (!el || prefersReduced()) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg)`
  }, [max])
  const onLeave = useCallback(() => {
    const el = ref.current
    if (el) el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)'
  }, [])
  return { ref, onMove, onLeave }
}

/** Scroll progress of the whole page (0..1) — for the top progress bar. */
export function usePageProgress() {
  const [p, setP] = useState(0)
  useEffect(() => {
    let raf = 0
    const tick = () => {
      raf = 0
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setP(max > 0 ? h.scrollTop / max : 0)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick) }
    tick()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return p
}
