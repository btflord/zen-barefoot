import { useRef, useState } from 'react'

/** Accordion — used for PDP details and FAQs. */
export function Accordion({ items, single = true, defaultOpen = 0 }) {
  const [open, setOpen] = useState(single ? defaultOpen : [defaultOpen])
  const isOpen = (i) => (single ? open === i : open.includes(i))
  const toggle = (i) => {
    if (single) setOpen(open === i ? -1 : i)
    else setOpen(isOpen(i) ? open.filter((x) => x !== i) : [...open, i])
  }
  return (
    <div className="pdp-acc">
      {items.map((it, i) => (
        <AccItem key={i} title={it.title} open={isOpen(i)} onClick={() => toggle(i)}>
          {it.body}
        </AccItem>
      ))}
    </div>
  )
}

function AccItem({ title, open, onClick, children }) {
  const ref = useRef(null)
  return (
    <div className={`acc-item ${open ? 'open' : ''}`}>
      <button className="acc-head" onClick={onClick} aria-expanded={open}>
        {title}
        <span className="acc-ic">+</span>
      </button>
      <div className="acc-body" style={{ maxHeight: open && ref.current ? ref.current.scrollHeight + 'px' : 0 }}>
        <div className="acc-body-in" ref={ref}>{children}</div>
      </div>
    </div>
  )
}

/** Colour swatch row. */
export function Swatches({ colors, selected, onSelect, size = 40 }) {
  return (
    <div className="pdp-swatches">
      {colors.map((c, i) => (
        <button
          key={c.name}
          className={`swatch ${selected === i ? 'sel' : ''}`}
          style={{ width: size, height: size }}
          onClick={() => onSelect(i)}
          title={c.name}
          aria-label={c.name}
          aria-pressed={selected === i}
        >
          <i style={{ background: c.hex }} />
        </button>
      ))}
    </div>
  )
}

/** Size selector grid. */
export function SizePicker({ sizes, selected, onSelect }) {
  return (
    <div className="size-grid" role="listbox" aria-label="Shoe size">
      {sizes.map((s) => (
        <button key={s} className={selected === s ? 'sel' : ''} onClick={() => onSelect(s)} role="option" aria-selected={selected === s}>
          {s}
        </button>
      ))}
    </div>
  )
}
