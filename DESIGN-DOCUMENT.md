# ZEN BAREFOOT® — Concept Site Design Document

**Project:** Demo MVP website for client pitch
**Stack:** React 18 + Vite + React Router (no animation libraries — all motion is custom)
**Design language (v3):** boxy editorial e-commerce — sharp corners everywhere, white
floating cards over grayscale photo strips, black info panels, ghost display type behind
products, bordered price-boxes with long arrows, thin rules. Neon zen green stays
reserved for socks/insoles surfaces.
**Location:** `First draft/zen-barefoot` · run with `npm run dev` → http://localhost:5199

---

## 1. The brand (from the Markdown brief)

Zen Barefoot is an Indian minimalist-footwear brand. Every product expresses one idea:
**let the foot do what it was designed to do.**

| Product | What it is | Price (MRP) |
|---|---|---|
| **ORIGIN** | Flagship barefoot trainer — knit upper, gym/run/walk | ₹4,499 (₹5,999) |
| **KAIROS** | Barefoot urban sneaker — vegan leather, non-marking sole | ₹4,999 (₹6,999) |
| **SUPER STRETCH SOCKS** | Ankle socks, arch-hug, toe splay, pack of 2 | ₹449 (₹599) |
| **REGROUND INSOLES** | 3mm/4mm flat insoles, 98% recycled PU | ₹199 (₹249) |

**Product truths used throughout the design:** wide toe box · zero drop · 5mm sole ·
215g · recycled materials · made in India · free shipping · 7-day exchange ·
35 five-star Google reviews · code `SHARKY5`.

### Visual identity (derived from the supplied assets)
| Token | Value | Source |
|---|---|---|
| Forest `--forest` | `#24443a` | Brand wave icon |
| Forest deep `--forest-deep` | `#142820` | Dark scenes |
| Night `--night` | `#0c110e` | Socks/insoles photography backgrounds |
| Zen green `--zen` | `#c8f542` | The neon socks & insoles — **reserved exclusively for the socks/insoles contexts** (Soft-goods section, dark PDPs, and the insole layer in the anatomy scene). Shoe sections use the calm palette below |
| Sea `--sea` | `#2e5f6b` | Kairos hero colourway |
| Sand `--sand` | `#e0cfae` | Kairos laces |
| Gum `--gum` | `#a9714b` | Gum outsole |
| Bone `--bone` | `#f2efe8` | Base background |

**Typography:**
- `Anton` — display. Condensed, loud, sporty (the Nike/Adidas energy).
- `Space Grotesk` — body/UI. Technical, friendly.
- `Instrument Serif` (italic) — the "zen" counterpoint. Used for emphasis words:
  *feel*, *zen*, *counts*, *trail*. The tension between shouty caps and a quiet
  italic serif **is** the brand voice: sport meets calm.

---

## 2. Inspiration audit — what we stole and from whom

| Site | Aspect borrowed | Where it lives here |
|---|---|---|
| **nike.com** | Full-bleed emotional hero, oversized condensed type, product-as-hero photography | Hero section, Story CTA |
| **nike.com** | Scroll-driven product storytelling ("tech explained in layers") | Anatomy exploded-shoe scene |
| **adidas.in** | Clean utilitarian product cards, visible pricing, strike-through MRP, ticker/marquee strips | Product rail, ticker strips, PDP layout |
| **adidas.in** | Mega-menu with product thumbnails | Nav Shop dropdown |
| **puma.com** | Bold colour-blocking per campaign section, diagonal section breaks | Kairos sea section (clip-path diagonal), night Soft-goods section |
| **puma.com** | Playful hover states / motion on cards | Tilt cards, arrow-rotate buttons, neon underlines |
| All three | Sticky add-to-cart bar on mobile PDPs | `.buybar` |
| All three | Review/social-proof band + FAQ accordions on PDP | Reviews belt, PDP FAQ band |

---

## 3. Site map & the surf flow

```
/                      HOME — an 11-scene scroll journey
/product/origin        PDP (light theme)
/product/kairos        PDP (light theme)
/product/socks         PDP (dark theme — matches its photography)
/product/soles         PDP (dark theme)
/about                 OUR STORY — founder narrative (original brand imagery)
/research              BAREFOOT RESEARCH — 7 curated studies with source links
/returns               RETURNS & EXCHANGE PORTAL — 4-step wizard
*                      → redirect home
```

**Colour rule:** neon zen green appears only where socks/insoles do. Everything
else uses the calm shoe palette — bone, sand, sea, forest, gum.

The home page is designed as a **narrative arc**, alternating light/dark and
calm/loud so no two consecutive screens feel the same:

| # | Scene | Background | Motion mechanic |
|---|---|---|---|
| 01 | **Showcase hero** — all four products | White card over grayscale photo strip | Numbered carousel (1–4, auto-advance, pauses on hover): each slide = ghost product word + blend-mode product shot + "THE ___" headline + bordered price-box; two rotating black offer tiles below; vertical social rail |
| 02 | **Ticker strip** | Black (sand on light PDPs, neon on dark PDPs) | Infinite marquee |
| 03 | **Principles** — "Why barefoot" | Bone | Three photo-led cards using real product photography (top view → toe box, side profile → zero drop, tread close-up → 5mm sole), each with a view-angle flag and a black caption panel |
| 04 | **Details** — "The numbers your feet notice" | Ink black + ghost word | Editorial spec board: 5MM / 0MM / 215G / 98% stat rows beside two framed, captioned close-up photos |
| 05 | **Product rail** — "The line-up" | Bone | Vertical scroll translated into horizontal card travel + progress bar |
| 06 | **Origin feature** | Paper | Multi-speed parallax photo collage, ghost outline word, stat blocks |
| 07 | **Kairos feature** | Sea gradient, diagonal top edge | Live colourway swapper (Sea/White/Black) with slide-in swap animation |
| 08 | **Soft goods** — socks + insoles | Night | Pointer-tilt 3D cards, neon hover edge, ghost heading |
| 09 | **Sustainability** | Forest | Count-up stats, rotating SVG seal, wave divider out |
| 10 | **Reviews** — "Word from the ground" | Bone | Auto-scrolling belt (pauses on hover), serif pull-quotes |
| 11 | **Story CTA** — "The city is your *trail*." | Full-bleed street photo | Background parallax (moves against scroll) |
| — | **Footer** | Night | Giant outline wordmark, newsletter, link grid |

**Why it's interesting to surf:** three different scroll mechanics (sticky-switch,
exploded view, horizontal rail) are spaced out by simpler parallax scenes, so the
page keeps "changing gear". Every product also gets a *differently designed*
moment on the home page before its PDP.

---

## 4. Component inventory

### Motion primitives — `src/hooks/useMotion.js`
| Hook | Purpose |
|---|---|
| `useReveal()` | IntersectionObserver → `.in` class (fade/slide/clip reveals). Respects `prefers-reduced-motion` |
| `useParallax()` | rAF scroll loop; children with `data-speed` translate at that fraction |
| `useSectionProgress()` | 0→1 progress through a tall pinned section (drives Philosophy, Anatomy, Rail) |
| `useTilt()` | Pointer-tracking 3D card tilt |
| `usePageProgress()` | Whole-page progress (top bar) |

### SVG objects — `src/components/Svgs.jsx`
- `SealSVG` — rotating "Recycled · Made in India · Cruelty free" seal
- `WaveDivider` — brand-wave section divider
- Inline line-icon SVGs: social rail, long arrows, returns-portal icons (exchange / return / check)

### UI components — `src/components/`
- `Nav` — transparent→frosted on scroll, mega-menu with product thumbs, cart button, mobile circle-reveal menu
- `Footer` — CTA, link grid, newsletter, outline wordmark
- `Marquee` — reusable infinite ticker
- `Controls.jsx` — `Accordion`, `Swatches`, `SizePicker`
- `cart.jsx` — `CartProvider` (state), `CartDrawer`, `CartToast`

### Sections — `src/sections/` (one file per home scene)
`Showcase` · `Principles` · `Details` · `Rail` · `OriginFeature` · `KairosFeature` ·
`SoftGoods` · `Sustain` · `Reviews` · `Story`

### Pages — `src/pages/`
- `Home.jsx` — stitches the 11 scenes
- `Product.jsx` — one PDP template, themed per product (`theme: 'bone' | 'sea' | 'dark'`):
  sticky gallery + thumbs, colour swap, size grid (nudge-shake if size missing),
  add-to-cart + toast, `SHARKY5` promo, spec/materials/delivery/care/box accordions,
  FAQ band, cross-sell banner, mobile sticky buy bar.
- `About.jsx` — **Our story**: founder-portrait hero, 5-chapter timeline with stat
  chips (₹20K shoes, 10+ physio visits), forest pull-quote band, the brand's own
  WALK/TRAIN/RUN campaign banners as parallax strips, dune-spread closing CTA.
  Copy condensed from zenbarefoot.com/pages/our-story; images are the brand's originals.
- `Research.jsx` — **Barefoot research**: full-bleed dark hero (martial-arts
  silhouette), 7 numbered study cards (year · source · takeaway · link to the
  original paper), sea-deep takeaways band, product CTA. Sources mirrored from
  zenbarefoot.com/pages/barefoot-research.
- `Returns.jsx` — **Returns & exchange portal**: professional 4-step wizard (order
  lookup with validation → item & reason → exchange-with-size-picker or return →
  review & submit) with COD rules enforced (exchange yes / refund no), a numbered
  01–04 resolution timeline, line-icon SVGs throughout (no emojis), and a sticky
  black policy sidebar. Linked from nav (mobile), footer and PDP USP line.

### Data — `src/data/products.js`
Single source of truth: catalogue, colourways→images, sizes, specs, materials,
FAQs, box contents, cross-sells, reviews. Swapping in a CMS later means replacing
this one file.

---

## 5. Interaction & motion spec

- **Easing:** everything uses `cubic-bezier(0.22, 1, 0.36, 1)` ("ease-out-quint" feel).
- **Reveals:** 0.7–1s, translate 26–34px, staggered via `[data-stagger]`.
- **Scroll scenes:** driven by *scroll position, not hijacking* — the wheel is never
  captured, so the page stays fast and accessible.
- **Hero intro:** brand loader (1.6s) → type lines mask-up → shoe fades/floats.
- **Buttons:** zen-green fill slides up under label; arrows nudge on hover.
- **Cards:** lift + image zoom; circular arrow rotates 45°.
- **Reduced motion:** all reveals/marquees/parallax collapse to static via
  `prefers-reduced-motion` (both in hooks and CSS).
- **Cart:** drawer slides from right with scrim; toast pill bottom-centre.

---

## 6. Things a client will ask (answers baked into the demo)

- **"Is it fast?"** No animation libraries; one rAF loop per mechanic; images lazy-loaded; ~9.5MB of optimised JPEGs total (originals were 30MB+).
- **"Does it work on phones?"** Fully responsive — stacked hero, drawer nav, sticky buy bar, horizontal thumb strip.
- **"Can we plug in Shopify?"** Yes — `products.js` mirrors a Shopify product shape (variants = colour×size); the cart context is swappable for a Storefront API cart.
- **"Accessibility?"** Semantic landmarks, aria labels on controls, keyboard-focusable menus/accordions, reduced-motion support, alt text everywhere.

## 7. Suggested next steps (post-pitch)

1. Real checkout (Shopify Storefront API or Razorpay).
2. Size-guide modal using the provided `Size_Guide.jpg`.
3. Kairos "White/Black" photography at same angle set as Sea for a flawless swap.
4. Replace Google-hosted fonts with self-hosted files.
5. SEO pass: meta/OG images, product JSON-LD, sitemap.
6. CMS for the review feed (currently the 8 best quotes from the 35 Google reviews).
