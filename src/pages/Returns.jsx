import { useState } from 'react'
import { Link } from 'react-router-dom'
import { productList, SIZES } from '../data/products'

const STEPS = ['Order', 'Item & reason', 'Resolution', 'Review']
const REASONS = ['Size too small', 'Size too big', 'Manufacturing defect', 'Received wrong item', 'Other']

export default function Returns() {
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({
    orderId: '', email: '', product: null, reason: null,
    comments: '', mode: null, newSize: null, cod: false
  })
  const [errs, setErrs] = useState({})
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const validate = () => {
    const e = {}
    if (step === 0) {
      if (!/^ZB-?\d{4,}$/i.test(form.orderId.trim())) e.orderId = 'Order IDs look like ZB-12345 — it’s on your confirmation mail.'
      if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = 'Enter the email you ordered with.'
    }
    if (step === 1) {
      if (form.product === null) e.product = 'Pick the product you want to send back.'
      if (!form.reason) e.reason = 'Tell us what went wrong.'
    }
    if (step === 2) {
      if (!form.mode) e.mode = 'Choose an exchange or a return.'
      if (form.mode === 'exchange' && needsSize && !form.newSize) e.newSize = 'Pick the size you’d like instead.'
      if (form.mode === 'return' && form.cod) e.mode = 'COD orders can be exchanged, but not returned.'
    }
    setErrs(e)
    return Object.keys(e).length === 0
  }

  const next = () => { if (validate()) setStep((s) => s + 1) }
  const back = () => { setErrs({}); setStep((s) => s - 1) }
  const submit = () => setDone(true)

  const prod = form.product !== null ? productList[form.product] : null
  const needsSize = prod ? (prod.kind === 'shoe' || prod.slug === 'soles') : true

  return (
    <main className="returns">
      <div className="wrap">
        <div className="rt-head">
          <span className="kicker">Customer care</span>
          <h1>Returns &amp; <em>exchange</em></h1>
          <p>
            If the fit isn't right, we'll resolve it. Submit the request below —
            most cases are settled with a single call and a doorstep pickup.
          </p>
        </div>

        <div className="rt-grid">
          <div className="rt-card">
            {done ? (
              <Success form={form} prod={prod} />
            ) : (
              <>
                <div className="rt-steps" aria-label="Progress">
                  {STEPS.map((s, i) => (
                    <div key={s} className={`st ${i === step ? 'on' : ''} ${i < step ? 'done' : ''}`}>{s}</div>
                  ))}
                </div>

                {step === 0 && (
                  <>
                    <div className="rt-field">
                      <label htmlFor="rt-order">Order ID</label>
                      <input id="rt-order" placeholder="ZB-12345" value={form.orderId} onChange={(e) => set('orderId', e.target.value)} />
                      {errs.orderId ? <div className="err">{errs.orderId}</div> : <div className="rt-hint">It’s in your order confirmation email.</div>}
                    </div>
                    <div className="rt-field">
                      <label htmlFor="rt-email">Email</label>
                      <input id="rt-email" type="email" placeholder="you@example.com" value={form.email} onChange={(e) => set('email', e.target.value)} />
                      {errs.email && <div className="err">{errs.email}</div>}
                    </div>
                    <label style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 14, color: 'var(--ink-60)' }}>
                      <input type="checkbox" checked={form.cod} onChange={(e) => set('cod', e.target.checked)} style={{ width: 18, height: 18, accentColor: 'var(--forest)' }} />
                      This was a Cash-on-Delivery order
                    </label>
                  </>
                )}

                {step === 1 && (
                  <>
                    <div className="rt-field">
                      <label>Which product?</label>
                      <div className="rt-options">
                        {productList.map((p, i) => (
                          <button key={p.slug} className={`rt-opt ${form.product === i ? 'sel' : ''}`} onClick={() => set('product', i)}>
                            <b>{p.name}</b><span>{p.series}</span>
                          </button>
                        ))}
                      </div>
                      {errs.product && <div className="err">{errs.product}</div>}
                    </div>
                    <div className="rt-field">
                      <label>What went wrong?</label>
                      <div className="rt-chiprow">
                        {REASONS.map((r) => (
                          <button key={r} className={`rt-chip ${form.reason === r ? 'sel' : ''}`} onClick={() => set('reason', r)}>{r}</button>
                        ))}
                      </div>
                      {errs.reason && <div className="err">{errs.reason}</div>}
                    </div>
                    <div className="rt-field">
                      <label htmlFor="rt-comments">Anything else? <span style={{ fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>(optional)</span></label>
                      <textarea id="rt-comments" rows="3" placeholder="e.g. exchange for UK9 please" value={form.comments} onChange={(e) => set('comments', e.target.value)} />
                    </div>
                  </>
                )}

                {step === 2 && (
                  <>
                    <div className="rt-field">
                      <label>How should we fix it?</label>
                      <div className="rt-options">
                        <button className={`rt-opt ${form.mode === 'exchange' ? 'sel' : ''}`} onClick={() => set('mode', 'exchange')}>
                          <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 9V7a2 2 0 0 1 2-2h13" /><path d="M16 2l3 3-3 3" /><path d="M20 15v2a2 2 0 0 1-2 2H5" /><path d="M8 22l-3-3 3-3" /></svg>
                          <b>Exchange</b>
                          <span>Swap for another size — you don’t place a new order, we handle everything.</span>
                        </button>
                        <button className={`rt-opt ${form.mode === 'return' ? 'sel' : ''}`} onClick={() => set('mode', 'return')} disabled={form.cod}>
                          <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 14L4 9l5-5" /><path d="M4 9h11a5 5 0 0 1 5 5v1a5 5 0 0 1-5 5H8" /></svg>
                          <b>Return</b>
                          <span>Send it back for a refund to your original payment method.</span>
                        </button>
                      </div>
                      {errs.mode && <div className="err">{errs.mode}</div>}
                    </div>

                    {form.mode === 'exchange' && needsSize && (
                      <div className="rt-field">
                        <label>New size</label>
                        <div className="rt-chiprow">
                          {(prod ? prod.sizes : SIZES).map((s) => (
                            <button key={s} className={`rt-chip ${form.newSize === s ? 'sel' : ''}`} onClick={() => set('newSize', s)}>{s}</button>
                          ))}
                        </div>
                        {errs.newSize && <div className="err">{errs.newSize}</div>}
                      </div>
                    )}

                    {form.cod && (
                      <div className="rt-warn">
                        <b>Note</b>
                        <span>Cash-on-delivery orders are eligible for exchange, not refund.</span>
                      </div>
                    )}
                  </>
                )}

                {step === 3 && (
                  <div className="rt-review">
                    <div className="row"><span>Order</span><span>{form.orderId.toUpperCase()} · {form.email}</span></div>
                    <div className="row"><span>Product</span><span>{prod?.name}</span></div>
                    <div className="row"><span>Reason</span><span>{form.reason}</span></div>
                    <div className="row"><span>Resolution</span><span>{form.mode === 'exchange' ? `Exchange${form.newSize ? ' → ' + form.newSize : ''}` : 'Return & refund'}</span></div>
                    {form.comments && <div className="row"><span>Notes</span><span>{form.comments}</span></div>}
                    <div className="rt-warn" style={{ marginTop: 8 }}>
                      <b>What happens next</b>
                      <span>Once submitted, we will call you within 24 hours to confirm the request and arrange a doorstep pickup. Please keep the tags intact.</span>
                    </div>
                  </div>
                )}

                <div className="rt-nav">
                  {step > 0 ? <button className="btn ghost" onClick={back}>← Back</button> : <span />}
                  {step < 3
                    ? <button className="btn" onClick={next}>Continue <span className="arr">→</span></button>
                    : <button className="btn forest" onClick={submit}>Submit request <span className="arr">→</span></button>}
                </div>
              </>
            )}
          </div>

          <aside className="rt-policy">
            <h3>The <em>no-drama</em> policy</h3>
            <ul>
              <li>7-day no-questions exchange &amp; return, from the day you receive it.</li>
              <li>Wear them, try them — just keep the tag intact.</li>
              <li>Exchanges are free. You never place a second order.</li>
              <li>COD orders: exchange yes, refund no.</li>
              <li>Socks &amp; insoles: returns for manufacturing defects only.</li>
              <li>Pickup from your door, anywhere in India.</li>
            </ul>
            <div className="contact">
              Prefer a human? Mail <a href="mailto:hello@zenbarefoot.com">hello@zenbarefoot.com</a> with
              your Order ID — we reply within 24 hours.
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}

function Success({ form, prod }) {
  return (
    <div className="rt-success">
      <div className="tick">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5" /></svg>
      </div>
      <h2>Request received</h2>
      <p>
        {form.mode === 'exchange'
          ? <>We’re on it — your {prod?.name} will be swapped{form.newSize ? ` for ${form.newSize}` : ''}. No new order needed.</>
          : <>We’re on it — your {prod?.name} return is registered and the refund will follow the pickup.</>}
      </p>
      <div className="rt-timeline">
        <div><div className="tl-num">01</div><b>Request logged</b><span>just now</span></div>
        <div><div className="tl-num">02</div><b>Confirmation call</b><span>within 24 hours</span></div>
        <div><div className="tl-num">03</div><b>Doorstep pickup</b><span>2–3 days</span></div>
        <div><div className="tl-num">04</div><b>{form.mode === 'exchange' ? 'Replacement ships' : 'Refund issued'}</b><span>after pickup</span></div>
      </div>
      <Link to="/" className="btn" style={{ marginTop: 24 }}>Back to the shop <span className="arr">→</span></Link>
    </div>
  )
}
