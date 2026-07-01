import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { fmt } from './data/products'

const CartCtx = createContext(null)
export const useCart = () => useContext(CartCtx)

export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const [open, setOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(0)

  const add = useCallback((item) => {
    setItems((prev) => {
      const key = item.slug + item.color + (item.size || '')
      const hit = prev.find((i) => i.key === key)
      if (hit) return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i))
      return [...prev, { ...item, key, qty: 1 }]
    })
    clearTimeout(toastTimer.current)
    setToast(`${item.name} — added to cart`)
    toastTimer.current = setTimeout(() => setToast(null), 2600)
  }, [])

  const remove = useCallback((key) => setItems((prev) => prev.filter((i) => i.key !== key)), [])
  const count = items.reduce((n, i) => n + i.qty, 0)
  const total = items.reduce((n, i) => n + i.qty * i.price, 0)

  const value = useMemo(
    () => ({ items, add, remove, count, total, open, setOpen, toast }),
    [items, add, remove, count, total, open, toast]
  )
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>
}

export function CartDrawer() {
  const { items, remove, total, open, setOpen } = useCart()
  return (
    <>
      <div className={`cart-scrim ${open ? 'open' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`cart-drawer ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="cart-head">
          <h3>Your Cart</h3>
          <button onClick={() => setOpen(false)} aria-label="Close cart">✕</button>
        </div>
        <div className="cart-items">
          {items.length === 0 ? (
            <div className="cart-empty">
              <p>Nothing here yet.<br />Your feet deserve better.</p>
            </div>
          ) : (
            items.map((i) => (
              <div className="cart-item" key={i.key}>
                <img src={i.image} alt={i.name} />
                <div>
                  <div className="ci-name">{i.name}</div>
                  <div className="ci-meta">{i.color}{i.size ? ` · ${i.size}` : ''} · ×{i.qty}</div>
                  <div className="ci-meta"><b>{fmt(i.price * i.qty)}</b></div>
                </div>
                <button className="ci-x" onClick={() => remove(i.key)} aria-label="Remove">✕</button>
              </div>
            ))
          )}
        </div>
        <div className="cart-foot">
          <div className="cart-total"><span>Total</span><span>{fmt(total)}</span></div>
          <button className="btn forest" style={{ justifyContent: 'center' }}>Checkout <span className="arr">→</span></button>
          <div className="cart-note">Demo build — checkout is disabled. Free shipping across India.</div>
        </div>
      </aside>
    </>
  )
}

export function CartToast() {
  const { toast } = useCart()
  return (
    <div className={`toast ${toast ? 'show' : ''}`} role="status">
      <span className="dot" /> {toast || ''}
    </div>
  )
}
