// Product catalogue — sourced from the Zen Barefoot® product pages (Markdown brief).
// All prices in INR. Images live in /public/img.

export const SIZES = [
  'UK4/Z2', 'UK5/Z3', 'UK5.5/Z4', 'UK6/Z5', 'UK7/Z6', 'UK8/Z7',
  'UK9/Z8', 'UK10/Z9', 'UK10.5/Z10', 'UK11/Z11', 'UK12/Z12', 'UK13/Z13'
]

export const products = {
  origin: {
    slug: 'origin',
    kind: 'shoe',
    name: 'ORIGIN',
    series: 'The all-rounder',
    tagline: 'Train. Walk. Run. Naturally.',
    blurb:
      'Our first minimalist barefoot shoe. Wide toe box, zero heel-to-toe drop and a thin 5mm sole let you move the way your feet were designed to. Gym, roads, trails — all of it.',
    price: 4499,
    mrp: 5999,
    weight: '215g',
    weightNote: 'Single shoe · EU 42 / UK 8',
    theme: 'bone',
    accent: '#7c8894',
    colors: [
      {
        name: 'White',
        hex: '#e9e6df',
        images: ['/img/origin-white-side.png', '/img/origin-white-angle.png', '/img/origin-white-side-l.png', '/img/origin-white-sole.png']
      },
      {
        name: 'Navy Blue',
        hex: '#1d2a4d',
        images: ['/img/origin-navy-side.png', '/img/origin-navy-angle.png', '/img/origin-navy-sole.png']
      },
      {
        name: 'Black',
        hex: '#191919',
        images: ['/img/origin-black-side.png', '/img/origin-black-angle.png', '/img/origin-black-sole.png']
      }
    ],
    sizes: SIZES,
    highlights: [
      { k: 'DROP', v: '0mm' },
      { k: 'SOLE', v: '5mm' },
      { k: 'WEIGHT', v: '215g' },
      { k: 'TOE BOX', v: 'WIDE' }
    ],
    specs: [
      { title: 'Durable outsole', body: 'A brand-new all-rubber outsole with extremely powerful grip on all surfaces. Thickness: 5mm.' },
      { title: 'Removable insole', body: 'A 3mm thin die-cut 98% recycled PU foam insole — mild cushion, full barefoot feeling. Remove it to feel the ground even more.' },
      { title: 'Breathable cotton upper', body: 'A highly stretchable and breathable cotton-knit upper for complete movement freedom.' },
      { title: 'Featherweight', body: '215g per shoe (EU 42 / UK 8). You will forget you are wearing them.' }
    ],
    materials: [
      ['Outsole', '100% Rubber'],
      ['Upper', 'Highbulk Yarn 58% · Spandex-covered Yarn 42%'],
      ['Lining', '100% Cotton'],
      ['Insole', 'Recycled PU Foam (98% recycled)'],
      ['Laces', '100% RPET']
    ],
    care: [
      'Remove the insole, wash with cold water and soap, hang dry.',
      'Dry-clean friendly.',
      'Never machine wash or machine dry — just dip and dry.'
    ],
    box: ['One pair of Zen Origin', 'A pair of Zen Stretch Socks', 'A multi-purpose Zen Carry Bag'],
    faqs: [
      { q: 'Are Origins good for flat feet?', a: 'Yes. Origins let you walk naturally and truly engage your arch muscles, strengthening them over time. Transition slowly so your muscles adapt.' },
      { q: 'Are Origins waterproof?', a: 'They are made of highly breathable high-bulk yarn — breathable, not waterproof.' },
      { q: 'Are Origins unisex?', a: 'Yes — one shoe for all genders and ages.' },
      { q: 'Are Origins safe for Indian roads?', a: 'A lab-tested, wear-resistant 5mm sole keeps you protected from the elements.' },
      { q: 'How long do they last?', a: 'Highly durable, wear-resistant materials — designed to last 1.5 to 3 years depending on usage.' },
      { q: 'Where are Origins manufactured?', a: 'At a Zen Barefoot partner factory in India.' }
    ],
    crossSell: { slug: 'kairos', line: 'Looking for something more casual?', pitch: 'Try Zen Kairos — India’s first barefoot urban sneaker, made for daily use.' }
  },

  kairos: {
    slug: 'kairos',
    kind: 'shoe',
    name: 'KAIROS',
    series: 'The urban sneaker',
    tagline: 'Barefoot shoes that actually look good.',
    blurb:
      'The perfect urban sneaker. Thin sole, wide toe box, zero drop — all the benefits of a barefoot shoe in a sleek vegan-leather build with a non-marking sole. Office, coffee runs, even indoor courts.',
    price: 4999,
    mrp: 6999,
    weight: '215g',
    weightNote: 'Single shoe · EU 42 / UK 8',
    theme: 'sea',
    accent: '#2e6470',
    colors: [
      {
        name: 'Sea',
        hex: '#2e5f6b',
        images: ['/img/kairos-sea-side.jpg', '/img/kairos-sea-angle.jpg', '/img/kairos-sea-top.jpg', '/img/kairos-sole.jpg']
      },
      {
        name: 'White',
        hex: '#f2efe6',
        images: ['/img/kairos-white-side.png', '/img/kairos-white-angle.jpg', '/img/kairos-white-top.jpg']
      },
      {
        name: 'Black',
        hex: '#1c1c1e',
        images: ['/img/kairos-black-angle.jpg', '/img/kairos-black-top.jpg', '/img/kairos-sole.jpg']
      }
    ],
    sizes: SIZES,
    highlights: [
      { k: 'DROP', v: '0mm' },
      { k: 'SOLE', v: '5mm · NON-MARKING' },
      { k: 'WEIGHT', v: '215g' },
      { k: 'UPPER', v: 'VEGAN LEATHER' }
    ],
    specs: [
      { title: 'Non-marking outsole', body: 'All-rubber, extremely grippy on all surfaces and safe for indoor courts. Thickness: 5mm.' },
      { title: 'Removable insole', body: 'A 4mm die-cut 98% recycled PU foam insole. Remove it to feel the ground more.' },
      { title: 'Engineered vegan leather upper', body: 'Highly durable, non-creasing, water-resistant vegan PU microfibre with a breathable mesh tongue.' },
      { title: 'Featherweight', body: '215g per shoe (EU 42 / UK 8) — sneaker looks, barefoot feel.' }
    ],
    materials: [
      ['Outsole', '100% Rubber · Non-marking'],
      ['Upper', 'Vegan P.U. Microfibre · Mesh tongue'],
      ['Lining', 'Mesh'],
      ['Insole', 'Recycled PU Foam (98% recycled)'],
      ['Laces', '100% RPET']
    ],
    care: [
      'Remove the insole, wipe or wash with cold water and soap, hang dry.',
      'Dry-clean friendly.',
      'Never machine wash or machine dry — just dip and dry.'
    ],
    box: ['One pair of Zen Kairos', 'A pair of Zen Stretch Socks', 'A multi-purpose Zen Carry Bag'],
    faqs: [
      { q: 'Are Kairos good for flat feet?', a: 'Yes. Kairos let you walk naturally and engage your arch muscles. Transition slowly so your muscles adapt.' },
      { q: 'Are Kairos waterproof?', a: 'The vegan PU leather is water-resistant — splash-proof for city life, not fully waterproof.' },
      { q: 'Can I wear Kairos on indoor courts?', a: 'Yes — the non-marking rubber sole is made for indoor sports.' },
      { q: 'Should I wear socks with Kairos?', a: 'Yes. We recommend flexible or five-finger socks — like our Super Stretch Socks.' },
      { q: 'How long do they last?', a: 'Crease-resistant, highly durable materials — designed for 1.5 to 3 years of daily wear.' },
      { q: 'Where are Kairos manufactured?', a: 'At a Zen Barefoot partner factory in India.' }
    ],
    crossSell: { slug: 'origin', line: 'Looking for something more sporty?', pitch: 'Try Zen Origin — super flexible, lightweight and sport-ready.' }
  },

  socks: {
    slug: 'socks',
    kind: 'accessory',
    name: 'SUPER STRETCH SOCKS',
    series: 'Pack of 2',
    tagline: 'Let your toes splay.',
    blurb:
      'Ankle-length socks knitted with super-stretch materials. They hold your foot at the arch and let your toes splay naturally — a cotton, spandex and polyester blend built for workouts and long runs.',
    price: 449,
    mrp: 599,
    weight: null,
    theme: 'dark',
    accent: '#c8f542',
    colors: [
      { name: 'Zen Green | Zen Green', hex: '#c8f542', images: ['/img/socks-hero.jpg', '/img/socks-2.jpg', '/img/socks-3.jpg'] },
      { name: 'Bright White | Bright White', hex: '#f4f1ea', images: ['/img/socks-4.jpg', '/img/socks-2.jpg'] },
      { name: 'Deep Black | Deep Black', hex: '#191919', images: ['/img/socks-5.jpg', '/img/socks-3.jpg'] },
      { name: 'Deep Black | Zen Green', hex: '#5d7226', images: ['/img/socks-3.jpg', '/img/socks-hero.jpg'] },
      { name: 'Deep Black | Bright White', hex: '#6e6e68', images: ['/img/socks-2.jpg', '/img/socks-5.jpg'] }
    ],
    sizes: ['UK3 – UK9 (one size)'],
    highlights: [
      { k: 'FIT', v: 'ARCH HUG' },
      { k: 'TOES', v: 'FREE SPLAY' },
      { k: 'LENGTH', v: 'ANKLE' },
      { k: 'PACK', v: '2 PAIRS' }
    ],
    specs: [
      { title: 'Arch-hug design', body: 'The knit grips around your arch and stays put — no bunching mid-run.' },
      { title: 'Toe freedom', body: 'A wide, stretchable toe pocket lets your toes splay naturally, exactly like barefoot.' },
      { title: 'Workout blend', body: 'Cotton for comfort, polyester for durability, spandex for the stretch. Made for long runs.' }
    ],
    materials: [
      ['Cotton', '85%'],
      ['Polyester', '13%'],
      ['Spandex', '2%']
    ],
    care: ['100% machine washable.'],
    box: ['Two pairs of Zen Super Stretch Socks'],
    faqs: [
      { q: 'Which sizes do they fit?', a: 'One super-stretch size fits UK3 through UK9 comfortably.' },
      { q: 'Can I return them?', a: 'Free 7-day return in case of a manufacturing defect. Worn or used products are not returnable.' }
    ],
    crossSell: { slug: 'kairos', line: 'Socks deserve good company.', pitch: 'Pair them with Zen Kairos — barefoot shoes should be worn with socks.' }
  },

  soles: {
    slug: 'soles',
    kind: 'accessory',
    name: 'REGROUND INSOLES',
    series: '3mm & 4mm',
    tagline: 'Tune your ground feel.',
    blurb:
      'Thin, flat, minimalist insoles for barefoot shoes — the default in every Zen Barefoot shoe. Just the right cushion while keeping ground feel and proprioception. Removable, replaceable, 98% recycled.',
    price: 199,
    mrp: 249,
    weight: null,
    theme: 'dark',
    accent: '#c8f542',
    colors: [
      { name: '3mm | Zen Green', hex: '#c8f542', images: ['/img/soles-hero.jpg', '/img/soles-2.jpg', '/img/soles-3.jpg'] },
      { name: '4mm | Walnut', hex: '#8a6a4f', images: ['/img/soles-4.jpg', '/img/soles-5.jpg'] }
    ],
    sizes: SIZES,
    highlights: [
      { k: 'THIN', v: '3MM / 4MM' },
      { k: 'PROFILE', v: 'FLAT · ZERO DROP' },
      { k: 'RECYCLED', v: '98%' },
      { k: 'FIT', v: 'ALL ZEN SHOES' }
    ],
    specs: [
      { title: 'Ground feel, kept', body: 'Flat and thin so proprioception stays intact — cushion without disconnection.' },
      { title: 'Two thicknesses', body: '3mm for maximum feel, 4mm for a touch more comfort. Swap any time.' },
      { title: '98% recycled', body: 'Die-cut from recycled PU foam. Good for feet, lighter on the planet.' }
    ],
    materials: [['Foam', '98% Recycled PU']],
    care: ['100% machine washable.'],
    box: ['One pair of Reground Insoles'],
    faqs: [
      { q: 'Do they fit my Zen shoes?', a: 'Yes — every Zen Barefoot shoe ships with removable, replaceable Reground insoles.' },
      { q: '3mm or 4mm?', a: '3mm ships in Origin, 4mm in Kairos. Pick 3mm for more ground feel, 4mm for more cushion.' }
    ],
    crossSell: { slug: 'origin', line: 'Fresh insoles, fresh start.', pitch: 'Drop them into a new pair of Zen Origin.' }
  }
}

export const productList = [products.origin, products.kairos, products.socks, products.soles]

export const reviews = [
  { name: 'Priti K', date: 'Jun 2026', text: 'My first ever pair of barefoot shoes. I have worn them everywhere — rocky hike trails, rough terrain, everyday wear. I have never felt so comfortable and pain-free. Strangers stop me to ask where I got these.', stars: 5 },
  { name: 'Lunatic ACE', date: 'Jun 2026', text: 'Among the best training shoes I have worn. The way they stretch, bend and move with the feet delivers an exceptional barefoot feel while still offering protection. Natural, stable, highly responsive.', stars: 5 },
  { name: 'Sparsh Chaudhri', date: 'May 2026', text: 'God-tier shoes. Ordered on a whim after an Instagram ad — now they have taken over my Nikes for almost everything.', stars: 5 },
  { name: 'Puru Agrawal', date: 'Apr 2026', text: 'Sole grip is 10/10 on any surface. The whole delivery was an experience — socks, a carry bag, even flower seeds to sow. Happy to be their customer.', stars: 5 },
  { name: 'Ashu J', date: 'Apr 2026', text: 'Best shoe I have ever worn in my life. So light, flexible — a true feeling of barefoot. "Born to Run" says we are built for this; this shoe ended my search.', stars: 5 },
  { name: 'Karthik A J', date: 'Apr 2026', text: 'The connection to the ground feels natural. Feet don’t feel crushed. Planning to order the blue and brown as well.', stars: 5 },
  { name: 'Joan Fernandes', date: 'Feb 2026', text: 'I used to import barefoot shoes from abroad. This Indian brand is fully cruelty-free, 3× cheaper, and the comfort is top notch. Couldn’t stop myself from buying two pairs.', stars: 5 },
  { name: 'Pragnesh Patel', date: 'Apr 2026', text: 'Actually minimalist — lightweight, flexible, and true to size. The perfect balance.', stars: 5 }
]

export const fmt = (n) => '₹' + n.toLocaleString('en-IN')
