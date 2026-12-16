import type { Product, SizePricing, Offer } from '../types'

const photos = (i: number) => `/images/category-${i}.webp`
const bedPhoto = (i: number) => `/images/mattress-${i}.webp`
const hero = '/images/hero.webp'

export const sizes = ['Single', 'Double', 'Queen', 'King']
export const mattressTypes = ['Orthopedic', 'Memory Foam', 'Latex', 'Dual Comfort', 'Spring']

export const categoryTiles = [
  ['Mattresses', 'Support for every sleeper', 0],
  ['Beds', 'A beautiful place to land', 1],
  ['Pillows', 'The softer side of sleep', 2],
  ['Furniture', 'Make room for comfort', 3],
  ['Accessories', 'The finishing touches', 4],
] as const

export const navItems = ['Mattresses', 'Beds', 'Pillows', 'Furniture', 'Accessories', 'Offers']
export const otherCategories = ['Beds', 'Bed Frames', 'Pillows', 'Furniture', 'Mattress Protectors', 'Sleep Accessories']

export const products: Product[] = [
  // ── Mattresses ──────────────────────────────────────────────
  {
    id: 'align',
    name: 'Align Orthopedic Mattress',
    category: 'Mattresses',
    type: 'Orthopedic',
    image: bedPhoto(0),
    images: [bedPhoto(0), hero, photos(0)],
    price: 8499,
    old: 12499,
    rating: 4.8,
    reviews: 1248,
    firmness: 'Medium Firm',
    thickness: 6,
    material: 'Support Foam',
    sleep: 'Back',
    copy: 'Targeted support that keeps your spine comfortably aligned.',
    badge: 'BESTSELLER',
    highlights: [
      'High-density orthopedic support foam',
      'Quilted breathable knit cover',
      'Reinforced edge support',
      'Zero partner disturbance',
      'Certified safe materials',
    ],
    specs: {
      'Comfort feel': 'Medium Firm',
      'Construction': 'Orthopedic support foam + base foam',
      'Cover': 'Breathable quilted knit',
      'Trial': '100 nights',
      'Warranty': '10 years',
    },
    reviewList: [
      { name: 'Ananya M.', city: 'Bengaluru', quote: 'The Align made a noticeable difference to my back. I wake up without stiffness now.', rating: 5, date: 'Nov 2024' },
      { name: 'Meera P.', city: 'Pune', quote: 'Beautiful finishing and comfortable from the very first night. Highly recommend.', rating: 5, date: 'Oct 2024' },
      { name: 'Suresh K.', city: 'Chennai', quote: 'Good support. Firm but not hard. Exactly what my doctor recommended.', rating: 4, date: 'Sep 2024' },
    ],
  },
  {
    id: 'cloud',
    name: 'Cloud Memory Foam Mattress',
    category: 'Mattresses',
    type: 'Memory Foam',
    image: bedPhoto(1),
    images: [bedPhoto(1), photos(2), photos(5)],
    price: 10999,
    old: 15999,
    rating: 4.9,
    reviews: 956,
    firmness: 'Plush',
    thickness: 8,
    material: 'Memory Foam',
    sleep: 'Side',
    copy: 'Deep, cushioning comfort that gently adapts to your shape.',
    badge: 'CUSTOMER FAVOURITE',
    highlights: [
      'Responsive memory foam layer',
      'Open-cell cooling technology',
      'Pressure point relief',
      'Motion isolation',
      'Soft knit cover',
    ],
    specs: {
      'Comfort feel': 'Plush',
      'Construction': 'Memory foam + transition foam + base foam',
      'Cover': 'Cooling soft knit',
      'Trial': '100 nights',
      'Warranty': '10 years',
    },
    reviewList: [
      { name: 'Rohan S.', city: 'Mumbai', quote: "Soft without sinking. The trial gave us confidence. Best sleep I've had in years.", rating: 5, date: 'Nov 2024' },
      { name: 'Priya T.', city: 'Hyderabad', quote: 'Side sleeper here — the pressure relief is exactly what I needed.', rating: 5, date: 'Oct 2024' },
      { name: 'Karan V.', city: 'Delhi', quote: 'Great comfort. Runs slightly warm in summer but overall excellent.', rating: 4, date: 'Aug 2024' },
    ],
  },
  {
    id: 'terra',
    name: 'Terra Natural Latex Mattress',
    category: 'Mattresses',
    type: 'Latex',
    image: photos(5),
    images: [photos(5), bedPhoto(2), photos(0)],
    price: 15499,
    old: 20999,
    rating: 4.7,
    reviews: 384,
    firmness: 'Medium Firm',
    thickness: 8,
    material: 'Natural Latex',
    sleep: 'Combination',
    copy: 'Naturally breathable comfort with a light, responsive feel.',
    badge: 'NATURAL LATEX',
    highlights: [
      '100% natural latex core',
      'Naturally hypoallergenic and antimicrobial',
      'Excellent air circulation',
      'Responsive and buoyant feel',
      'Eco-conscious materials',
    ],
    specs: {
      'Comfort feel': 'Medium Firm',
      'Construction': 'Natural latex + cotton batting',
      'Cover': 'Organic cotton quilted',
      'Trial': '100 nights',
      'Warranty': '10 years',
    },
    reviewList: [
      { name: 'Divya R.', city: 'Coimbatore', quote: 'The natural materials make a real difference. Breathable and responsive.', rating: 5, date: 'Oct 2024' },
      { name: 'Amit J.', city: 'Jaipur', quote: 'Premium feel. Worth every rupee for the quality.', rating: 4, date: 'Sep 2024' },
    ],
  },
  {
    id: 'duo',
    name: 'Duo Dual Comfort Mattress',
    category: 'Mattresses',
    type: 'Dual Comfort',
    image: photos(0),
    images: [photos(0), bedPhoto(0), photos(4)],
    price: 6999,
    old: 9999,
    rating: 4.6,
    reviews: 572,
    firmness: 'Firm',
    thickness: 6,
    material: 'Support Foam',
    sleep: 'Stomach',
    copy: 'Two distinct comfort feels in one thoughtfully made mattress.',
    badge: 'GREAT VALUE',
    highlights: [
      'Flip to switch between firm and medium',
      'High-density dual foam layers',
      'Durable double-sided design',
      'Value-for-money construction',
      'Washable zip cover',
    ],
    specs: {
      'Comfort feel': 'Firm / Medium (flippable)',
      'Construction': 'Dual foam layers',
      'Cover': 'Removable zip cover',
      'Trial': '100 nights',
      'Warranty': '7 years',
    },
    reviewList: [
      { name: 'Pooja L.', city: 'Nagpur', quote: 'The flip feature is genius. My husband prefers firm and I prefer medium — problem solved!', rating: 5, date: 'Nov 2024' },
      { name: 'Sanjay M.', city: 'Kolkata', quote: 'Good value. Solid construction and no sag after 6 months.', rating: 4, date: 'Jul 2024' },
    ],
  },
  {
    id: 'drift',
    name: 'Drift Pocket Spring Mattress',
    category: 'Mattresses',
    type: 'Spring',
    image: bedPhoto(2),
    images: [bedPhoto(2), photos(1), hero],
    price: 13999,
    old: 19999,
    rating: 4.8,
    reviews: 218,
    firmness: 'Medium Firm',
    thickness: 10,
    material: 'Pocket Springs',
    sleep: 'Side',
    copy: 'Individually wrapped springs keep movement on your side of the bed.',
    badge: 'NEW ARRIVAL',
    highlights: [
      '1000+ individually wrapped pocket springs',
      'Breathable spring core',
      'Zero partner disturbance',
      'Euro-top plush comfort layer',
      'Edge-to-edge support',
    ],
    specs: {
      'Comfort feel': 'Medium Firm',
      'Construction': 'Pocket springs + comfort foam + Euro-top',
      'Cover': 'Euro-top quilted',
      'Trial': '100 nights',
      'Warranty': '10 years',
    },
    reviewList: [
      { name: 'Neha G.', city: 'Pune', quote: 'Worth every rupee. The spring feel is classic but modern. No motion transfer at all.', rating: 5, date: 'Nov 2024' },
      { name: 'Vikram S.', city: 'Mumbai', quote: 'Comfortable right away. The edge support is noticeably good.', rating: 5, date: 'Oct 2024' },
    ],
  },
  {
    id: 'align-pro',
    name: 'Align Pro Orthopedic Mattress',
    category: 'Mattresses',
    type: 'Orthopedic',
    image: photos(0),
    images: [photos(0), bedPhoto(0), photos(5)],
    price: 11999,
    old: 16999,
    rating: 4.7,
    reviews: 423,
    firmness: 'Firm',
    thickness: 8,
    material: 'High-Density Foam',
    sleep: 'Back',
    copy: 'Medical-grade orthopedic support for deeper, restorative sleep.',
    badge: 'ORTHOPEDIC EXPERT',
    highlights: [
      'Medical-grade orthopedic foam',
      'Extra-firm lumbar zone',
      'Anti-sag edge support',
      'Moisture-wicking cover',
    ],
    reviewList: [
      { name: 'Dr. Ramesh N.', city: 'Chennai', quote: 'Recommended by my physiotherapist. The firm support is exactly right.', rating: 5, date: 'Nov 2024' },
    ],
    specs: { 'Comfort feel': 'Firm', 'Construction': 'High-density orthopedic foam', 'Trial': '100 nights', 'Warranty': '10 years' },
  },
  {
    id: 'cloud-cool',
    name: 'Cloud Cool Memory Foam Mattress',
    category: 'Mattresses',
    type: 'Memory Foam',
    image: photos(2),
    images: [photos(2), bedPhoto(1), photos(4)],
    price: 13499,
    old: 18999,
    rating: 4.8,
    reviews: 311,
    firmness: 'Plush',
    thickness: 10,
    material: 'Gel Memory Foam',
    sleep: 'Side',
    copy: 'Gel-infused memory foam for a cooler, pressure-free night.',
    badge: 'COOLING COMFORT',
    highlights: [
      'Gel-infused memory foam',
      'Phase-change cooling cover',
      'Deep pressure relief',
      'Extra thick comfort layer',
    ],
    reviewList: [
      { name: 'Anjali S.', city: 'Hyderabad', quote: "Finally a memory foam that doesn't sleep hot. The gel makes a real difference.", rating: 5, date: 'Oct 2024' },
    ],
    specs: { 'Comfort feel': 'Plush', 'Construction': 'Gel memory foam + base', 'Trial': '100 nights', 'Warranty': '10 years' },
  },
  {
    id: 'terra-hybrid',
    name: 'Terra Hybrid Latex Spring Mattress',
    category: 'Mattresses',
    type: 'Latex',
    image: photos(5),
    images: [photos(5), bedPhoto(2), photos(1)],
    price: 18999,
    old: 25999,
    rating: 4.9,
    reviews: 142,
    firmness: 'Medium Firm',
    thickness: 10,
    material: 'Natural Latex',
    sleep: 'Combination',
    copy: 'Natural latex over pocket springs — the best of both worlds.',
    badge: 'PREMIUM HYBRID',
    highlights: [
      'Natural latex over pocket springs',
      'Superior temperature regulation',
      'Responsive yet contouring',
      'Hypoallergenic certified',
    ],
    reviewList: [
      { name: 'Ritu P.', city: 'Bengaluru', quote: 'Premium in every sense. The bounce of latex with the support of springs.', rating: 5, date: 'Nov 2024' },
    ],
    specs: { 'Comfort feel': 'Medium Firm', 'Construction': 'Natural latex + pocket springs', 'Trial': '100 nights', 'Warranty': '10 years' },
  },

  // ── Beds ──────────────────────────────────────────────────────
  {
    id: 'nook',
    name: 'Nook Upholstered Bed',
    category: 'Beds',
    type: 'Beds',
    image: photos(1),
    images: [photos(1), photos(3), photos(4)],
    price: 24999,
    old: 32999,
    rating: 4.8,
    reviews: 189,
    firmness: '',
    thickness: 0,
    material: 'Oak & Linen',
    sleep: '',
    copy: 'A soft upholstered headboard meets a clean-lined oak base.',
    badge: 'RESTWELL ESSENTIAL',
    highlights: ['Solid oak frame', 'Linen upholstered headboard', 'Under-bed storage option', 'Assembly included'],
    specs: { 'Material': 'Solid oak + linen', 'Sizes available': 'Queen, King', 'Delivery': 'White-glove' },
    reviewList: [
      { name: 'Ishaan K.', city: 'Mumbai', quote: 'Exactly as pictured. Sturdy, stylish, and delivery was smooth.', rating: 5, date: 'Oct 2024' },
    ],
  },
  {
    id: 'form',
    name: 'Form Solid Oak Bed Frame',
    category: 'Beds',
    type: 'Bed Frames',
    image: photos(3),
    images: [photos(3), photos(1), photos(0)],
    price: 18999,
    old: 23999,
    rating: 4.7,
    reviews: 97,
    firmness: '',
    thickness: 0,
    material: 'Oak',
    sleep: '',
    copy: 'A low-profile frame made with warm, natural oak.',
    badge: 'RESTWELL ESSENTIAL',
    highlights: ['Solid oak slats', 'Low-profile Scandinavian design', 'No box spring needed', 'Easy flat-pack assembly'],
    specs: { 'Material': 'Solid oak', 'Sizes available': 'Queen, King', 'Finish': 'Natural oil' },
    reviewList: [
      { name: 'Tara M.', city: 'Delhi', quote: 'Clean lines. Easy to assemble. Looks more expensive than it is.', rating: 5, date: 'Sep 2024' },
    ],
  },
  {
    id: 'rise',
    name: 'Rise Platform Bed',
    category: 'Beds',
    type: 'Beds',
    image: photos(1),
    images: [photos(1), photos(3), hero],
    price: 15999,
    old: 20999,
    rating: 4.6,
    reviews: 74,
    firmness: '',
    thickness: 0,
    material: 'Engineered Wood',
    sleep: '',
    copy: 'A minimal platform bed with clean edges and generous storage.',
    badge: 'NEW ARRIVAL',
    highlights: ['Hydraulic storage lift', 'Engineered wood', 'Headboard with USB charging', 'Matte finish'],
    specs: { 'Material': 'Engineered wood', 'Storage': 'Hydraulic lift', 'Sizes available': 'Queen, King' },
    reviewList: [
      { name: 'Vikas N.', city: 'Pune', quote: 'The storage is massive. Perfect for a small bedroom.', rating: 5, date: 'Nov 2024' },
    ],
  },

  // ── Pillows ──────────────────────────────────────────────────
  {
    id: 'float',
    name: 'Float Sleep Pillow',
    category: 'Pillows',
    type: 'Pillows',
    image: photos(2),
    images: [photos(2), photos(4), photos(5)],
    price: 1499,
    old: 2199,
    rating: 4.6,
    reviews: 342,
    firmness: 'Soft',
    thickness: 0,
    material: 'Microfibre',
    sleep: 'Side',
    copy: 'A breathable everyday pillow with a soft, supportive fill.',
    badge: 'RESTWELL ESSENTIAL',
    highlights: ['Premium microfibre fill', 'Machine washable', 'Anti-allergen treated', 'Soft-touch shell'],
    sizes: ['Standard'],
    reviewList: [
      { name: 'Anjali V.', city: 'Mumbai', quote: 'Perfect loft. Not too flat, not too puffy. Great value.', rating: 5, date: 'Nov 2024' },
    ],
    specs: { 'Fill': 'Microfibre', 'Cover': 'Cotton-poly blend', 'Care': 'Machine washable' },
  },
  {
    id: 'cloud-pillow',
    name: 'Cloud Memory Foam Pillow',
    category: 'Pillows',
    type: 'Pillows',
    image: photos(4),
    images: [photos(4), photos(2), bedPhoto(1)],
    price: 2499,
    old: 3499,
    rating: 4.7,
    reviews: 198,
    firmness: 'Medium',
    thickness: 0,
    material: 'Memory Foam',
    sleep: 'Back',
    copy: 'Contoured memory foam support for neck and shoulder alignment.',
    badge: 'BESTSELLER',
    highlights: ['Contoured memory foam', 'Cervical support design', 'Cooling gel layer', 'Zippered cover'],
    sizes: ['Standard'],
    reviewList: [
      { name: 'Rashmi P.', city: 'Bengaluru', quote: 'Fixed my neck pain. Absolutely worth the price.', rating: 5, date: 'Oct 2024' },
    ],
    specs: { 'Fill': 'Memory foam', 'Cover': 'Cooling fabric', 'Care': 'Spot clean' },
  },
  {
    id: 'terra-pillow',
    name: 'Terra Latex Pillow',
    category: 'Pillows',
    type: 'Pillows',
    image: photos(5),
    images: [photos(5), photos(2), bedPhoto(0)],
    price: 2999,
    old: 4199,
    rating: 4.8,
    reviews: 112,
    firmness: 'Medium Firm',
    thickness: 0,
    material: 'Natural Latex',
    sleep: 'Combination',
    copy: 'Naturally hypoallergenic latex fill with a buoyant, responsive feel.',
    badge: 'NATURAL LATEX',
    highlights: ['Natural latex fill', 'Hypoallergenic', 'Naturally antimicrobial', 'Organic cotton cover'],
    sizes: ['Standard'],
    reviewList: [
      { name: 'Kartik M.', city: 'Chennai', quote: 'Keeps its shape beautifully. The latex feel is perfect.', rating: 5, date: 'Sep 2024' },
    ],
    specs: { 'Fill': 'Natural latex', 'Cover': 'Organic cotton', 'Care': 'Spot clean' },
  },

  // ── Furniture ────────────────────────────────────────────────
  {
    id: 'cove',
    name: 'Cove Lounge Chair',
    category: 'Furniture',
    type: 'Furniture',
    image: photos(3),
    images: [photos(3), photos(1), photos(4)],
    price: 16999,
    old: 21999,
    rating: 4.7,
    reviews: 86,
    firmness: '',
    thickness: 0,
    material: 'Linen',
    sleep: '',
    copy: 'A rounded lounge chair for quiet mornings and slow evenings.',
    badge: 'RESTWELL ESSENTIAL',
    highlights: ['Solid wood legs', 'Linen upholstery', 'Deep-seated comfort', 'Assembly included'],
    reviewList: [
      { name: 'Meena S.', city: 'Jaipur', quote: "The most comfortable chair I've owned. Great craftsmanship.", rating: 5, date: 'Oct 2024' },
    ],
    specs: { 'Material': 'Linen + solid wood', 'Colour': 'Natural', 'Dimensions': '75 × 80 × 85 cm' },
  },
  {
    id: 'settle',
    name: 'Settle Bedside Table',
    category: 'Furniture',
    type: 'Furniture',
    image: photos(3),
    images: [photos(3), photos(1), photos(4)],
    price: 7999,
    old: 10999,
    rating: 4.6,
    reviews: 54,
    firmness: '',
    thickness: 0,
    material: 'Oak',
    sleep: '',
    copy: 'A clean-lined bedside table with a drawer and open shelf.',
    badge: 'RESTWELL ESSENTIAL',
    highlights: ['Solid oak top', 'Single drawer', 'Open lower shelf', 'Cable management hole'],
    reviewList: [
      { name: 'Nikhil A.', city: 'Bengaluru', quote: 'Simple, well-made, and exactly the right size.', rating: 4, date: 'Sep 2024' },
    ],
    specs: { 'Material': 'Solid oak', 'Dimensions': '45 × 40 × 55 cm', 'Finish': 'Natural oil' },
  },

  // ── Mattress Protectors ──────────────────────────────────────
  {
    id: 'guard',
    name: 'Guard Mattress Protector',
    category: 'Mattress Protectors',
    type: 'Mattress Protectors',
    image: photos(4),
    images: [photos(4), photos(0), photos(2)],
    price: 1299,
    old: 1899,
    rating: 4.5,
    reviews: 237,
    firmness: '',
    thickness: 0,
    material: 'Cotton',
    sleep: '',
    copy: 'A light, washable layer to keep your mattress fresh.',
    badge: 'RESTWELL ESSENTIAL',
    highlights: ['Waterproof barrier', 'Cotton terry surface', 'Machine washable', 'Elasticated edges'],
    sizes: ['Single', 'Double', 'Queen', 'King'],
    reviewList: [
      { name: 'Sunita R.', city: 'Kolkata', quote: 'Exactly what I needed. Quiet, comfortable, and genuinely waterproof.', rating: 5, date: 'Oct 2024' },
    ],
    specs: { 'Material': 'Cotton terry + waterproof backing', 'Care': 'Machine washable 60°C', 'Fit': 'Up to 25 cm depth' },
  },
  {
    id: 'guard-pro',
    name: 'Guard Pro Mattress Protector',
    category: 'Mattress Protectors',
    type: 'Mattress Protectors',
    image: photos(0),
    images: [photos(0), photos(4), photos(2)],
    price: 1899,
    old: 2699,
    rating: 4.7,
    reviews: 145,
    firmness: '',
    thickness: 0,
    material: 'Bamboo Cotton',
    sleep: '',
    copy: 'Bamboo-cotton comfort with five-sided waterproof protection.',
    badge: 'UPGRADED PROTECTION',
    highlights: ['Bamboo cotton surface', '5-sided waterproof protection', 'Cooling technology', 'Allergen barrier'],
    sizes: ['Single', 'Double', 'Queen', 'King'],
    reviewList: [
      { name: 'Preethi J.', city: 'Mysuru', quote: 'The bamboo feel is very soft. Worth the upgrade.', rating: 5, date: 'Nov 2024' },
    ],
    specs: { 'Material': 'Bamboo cotton + waterproof backing', 'Care': 'Machine washable 40°C', 'Fit': 'Up to 30 cm depth' },
  },

  // ── Sleep Accessories ────────────────────────────────────────
  {
    id: 'hush',
    name: 'Hush Cotton Throw',
    category: 'Sleep Accessories',
    type: 'Sleep Accessories',
    image: photos(4),
    images: [photos(4), photos(2), hero],
    price: 1999,
    old: 2799,
    rating: 4.8,
    reviews: 174,
    firmness: '',
    thickness: 0,
    material: 'Cotton',
    sleep: '',
    copy: 'A tactile cotton throw that adds warmth without the weight.',
    badge: 'RESTWELL ESSENTIAL',
    highlights: ['100% cotton', 'Year-round weight', 'Machine washable', 'Natural dye colours'],
    reviewList: [
      { name: 'Laleh N.', city: 'Pune', quote: 'Perfectly weighted for summer nights. The texture is lovely.', rating: 5, date: 'Oct 2024' },
    ],
    specs: { 'Material': '100% cotton', 'Dimensions': '130 × 180 cm', 'Care': 'Machine washable' },
  },
  {
    id: 'drift-sheet',
    name: 'Drift Percale Sheet Set',
    category: 'Sleep Accessories',
    type: 'Sleep Accessories',
    image: photos(5),
    images: [photos(5), photos(4), photos(0)],
    price: 2499,
    old: 3499,
    rating: 4.7,
    reviews: 213,
    firmness: '',
    thickness: 0,
    material: 'Percale Cotton',
    sleep: '',
    copy: 'Crisp percale weave for a cool, hotel-quality feel.',
    badge: 'NEW ARRIVAL',
    highlights: ['200-thread count percale', 'Fitted + flat + 2 pillowcases', 'Pre-shrunk cotton', 'Deep pocket fitted sheet'],
    sizes: ['Single', 'Double', 'Queen', 'King'],
    reviewList: [
      { name: 'Farida H.', city: 'Ahmedabad', quote: "Crisp, cool and incredibly comfortable. Best sheets I've bought.", rating: 5, date: 'Nov 2024' },
    ],
    specs: { 'Material': 'Percale cotton', 'Thread count': '200', 'Set includes': 'Fitted + flat + 2 pillowcases', 'Care': 'Machine washable' },
  },
  {
    id: 'quiet',
    name: 'Quiet Memory Foam Topper',
    category: 'Sleep Accessories',
    type: 'Sleep Accessories',
    image: photos(2),
    images: [photos(2), photos(5), bedPhoto(1)],
    price: 3499,
    old: 4999,
    rating: 4.6,
    reviews: 128,
    firmness: 'Plush',
    thickness: 0,
    material: 'Memory Foam',
    sleep: 'Side',
    copy: 'Add a layer of plush memory foam to any existing mattress.',
    badge: 'QUICK UPGRADE',
    highlights: ['2-inch memory foam layer', 'Breathable cover', 'Non-slip base', 'Easy fit for all mattresses'],
    sizes: ['Single', 'Double', 'Queen', 'King'],
    reviewList: [
      { name: 'Dhruv P.', city: 'Jaipur', quote: 'Transformed my firm mattress overnight. Plush but not sinking.', rating: 5, date: 'Oct 2024' },
    ],
    specs: { 'Fill': 'Memory foam', 'Thickness': '2 inches', 'Cover': 'Removable, washable', 'Fit': 'Up to 30 cm depth' },
  },
]

export const findProduct = (id: string) => products.find(p => p.id === id)

export const discount = (p: Product) => Math.round((1 - p.price / p.old) * 100)

export const productSizes = (p: Product): string[] =>
  p.sizes
    ? p.sizes
    : p.category === 'Mattresses'
      ? sizes
      : ['Pillows', 'Furniture', 'Sleep Accessories'].includes(p.category)
        ? ['Standard']
        : ['Queen', 'King']

export const categoryImage = (name: string) =>
  mattressTypes.some(t => name.startsWith(t))
    ? products.find(p => name.startsWith(p.type))?.image || photos(0)
    : name.includes('Bed')
      ? photos(1)
      : name === 'Pillows'
        ? photos(2)
        : name === 'Furniture'
          ? photos(3)
          : ['Accessories', 'Sleep Accessories', 'Mattress Protectors'].includes(name)
            ? photos(4)
            : photos(0)

export const pathFor = (name: string) => `/shop/${encodeURIComponent(name)}`
export const productPath = (id: string) => `/product/${id}`
export const catalogue = '/shop/Mattresses'

export const delivery = (days = 4) => {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return date.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })
}

export const testimonials = [
  ['Ananya M.', 'Bengaluru', 'The Align made a noticeable difference. I wake up feeling supported, and the whole delivery process was refreshingly easy.'],
  ['Rohan S.', 'Mumbai', 'The Cloud is soft without feeling like I sink through it. The trial gave us the confidence to finally replace our old mattress.'],
  ['Meera P.', 'Pune', 'Beautiful finishing and a comfortable feel from the first night. The team helped me choose the right size for my bed.'],
  ['Priya T.', 'Hyderabad', 'The Terra latex mattress is worth every rupee. Breathable, natural, and I sleep cooler than I ever have.'],
  ['Suresh K.', 'Chennai', 'The orthopedic support changed everything for my back. No more waking up stiff.'],
  ['Pooja L.', 'Nagpur', 'The Duo dual-comfort is perfect for us — my partner flipped their side to firm and I kept mine on medium.'],
]

export const guides = [
  {
    id: 'firmness',
    title: 'How to choose the right mattress firmness',
    label: 'BUYING GUIDE',
    image: photos(0),
    text: 'Side sleepers often prefer a plusher surface to reduce pressure around the shoulder and hip. Back sleepers usually benefit from a medium-firm feel, while stomach sleepers may prefer a firmer surface. If you change positions overnight, look for a responsive mattress that balances contouring and support.',
    readTime: '4 min read',
  },
  {
    id: 'size',
    title: 'Finding the right mattress size for your room',
    label: 'BEDROOM BASICS',
    image: photos(1),
    text: 'Measure the inside of your bed frame rather than the outside edges. A single works well for compact rooms, a double gives solo sleepers more space, and a queen or king is a good fit for two. Leave enough room around the bed to open drawers and move comfortably.',
    readTime: '3 min read',
  },
  {
    id: 'routine',
    title: "Five small habits for a better night's sleep",
    label: 'SLEEP WELL',
    image: photos(4),
    text: 'Keep your bedtime consistent, dim the lights before bed, and make your bedroom cool and quiet. Try keeping your phone outside the bedroom and reserve a few minutes to unwind before you turn in.',
    readTime: '5 min read',
  },
  {
    id: 'materials',
    title: 'Memory foam, latex or springs — which is right?',
    label: 'MATERIAL GUIDE',
    image: photos(5),
    text: 'Memory foam contours closely to your body shape and excels at pressure relief, making it popular with side sleepers. Latex is naturally responsive and breathable, sleeping cooler and lasting longer than most foams. Pocket springs offer a traditional bouncy feel with good air circulation. Hybrid mattresses combine the benefits of two or more materials for a more versatile result.',
    readTime: '6 min read',
  },
  {
    id: 'care',
    title: 'How to care for your mattress and make it last',
    label: 'CARE GUIDE',
    image: photos(0),
    text: 'Rotate your mattress every three months to ensure even wear. Use a mattress protector to guard against spills and dust. Air it out occasionally by stripping the bed and opening windows. Avoid jumping on it and ensure your bed frame provides adequate support across the full surface.',
    readTime: '4 min read',
  },
]

export const faq: [string, string][] = [
  ['How does the 100-night trial work?', 'Try an eligible mattress at home for up to 100 nights. If it is not a fit, contact support within the trial window to arrange a return and pickup. Full details apply at the time of purchase.'],
  ['Can I order a custom size?', 'The storefront shows standard sizes. Contact our team if your frame needs a custom fit.'],
  ['What does the warranty cover?', 'Eligible mattresses have a limited warranty of up to 10 years for manufacturing defects. Normal wear and accidental damage are not covered.'],
  ['How do delivery and returns work?', 'Standard delivery is free on eligible orders. Enter a PIN code for an estimate, and contact support for help with exchanges or returns.'],
  ['How long does delivery take?', 'Standard delivery typically takes 4–7 working days depending on your location. Express delivery (available at checkout) can reach most metro areas in 2–3 days.'],
  ['Can I try before buying in a store?', 'We currently operate online only. The 100-night home trial is designed to give you the same confidence as trying in a showroom.'],
  ['What payment methods do you accept?', 'We accept UPI, credit and debit cards, net banking, and EMI options through major banks. Cash on delivery is available on select orders.'],
  ['Do you offer EMI options?', 'Yes. EMI is available through major banks and payment providers. Select EMI at checkout to see available plans for your order value.'],
  ['How should I maintain my mattress?', 'Rotate every 3 months for even wear, use a mattress protector, and spot-clean spills promptly. Avoid folding or bending. Full care guides are on our website.'],
]

export const perks: [string, string, string][] = [
  ['moon', '100-Night Trial', 'Sleep on it, risk-free'],
  ['truck', 'Free Delivery', 'To 19,000+ PIN codes'],
  ['shield', '10-Year Warranty', 'Built for lasting comfort'],
  ['rotate', 'Easy Returns', 'Hassle-free pickup'],
]

export const filterOptions: [string, string[]][] = [
  ['Size', sizes],
  [
    'Price',
    [
      'Under ₹5,000',
      '₹5,000–₹8,000',
      '₹8,000–₹15,000',
      '₹15,000–₹25,000',
      'Above ₹25,000',
    ],
  ],
  ['Type', mattressTypes],
  ['Firmness', ['Plush', 'Medium Firm', 'Firm']],
  ['Thickness', ['6 inches', '8 inches', '10 inches']],
  [
    'Material',
    ['Memory Foam', 'Natural Latex', 'Support Foam', 'Gel Memory Foam', 'Pocket Springs', 'High-Density Foam'],
  ],
  ['Sleep position', ['Side', 'Back', 'Stomach', 'Combination']],
  ['Rating', ['4.5 & above', '4.8 & above']],
  ['Availability', ['In stock', 'On offer']],
]

export const sorts = [
  'Recommended',
  'Best Selling',
  'Price: Low to High',
  'Price: High to Low',
  'Highest Rated',
  'New Arrivals',
]

// ── Per-size pricing tables ────────────────────────────────────────────────────
// Each entry keys on size name. Products that don't have an entry use the flat
// variantExtra() formula as before — this is purely additive.
export const sizePricingMap: Record<string, SizePricing> = {
  align: {
    Single: { price: 7499,  old: 10999 },
    Double: { price: 8499,  old: 12499 },
    Queen:  { price: 10499, old: 14999 },
    King:   { price: 12499, old: 17999 },
  },
  cloud: {
    Single: { price: 9499,  old: 13999 },
    Double: { price: 10999, old: 15999 },
    Queen:  { price: 13499, old: 19499 },
    King:   { price: 15999, old: 22999 },
  },
  terra: {
    Single: { price: 12999, old: 17999 },
    Double: { price: 15499, old: 20999 },
    Queen:  { price: 18999, old: 25999 },
    King:   { price: 22499, old: 29999 },
  },
  duo: {
    Single: { price: 5999, old: 8499 },
    Double: { price: 6999, old: 9999 },
    Queen:  { price: 8499, old: 11999 },
    King:   { price: 9999, old: 13999 },
  },
  drift: {
    Single: { price: 11999, old: 16999 },
    Double: { price: 13999, old: 19999 },
    Queen:  { price: 16999, old: 23999 },
    King:   { price: 19999, old: 27999 },
  },
  'align-pro': {
    Single: { price: 10499, old: 14999 },
    Double: { price: 11999, old: 16999 },
    Queen:  { price: 14499, old: 19999 },
    King:   { price: 16999, old: 23999 },
  },
  'cloud-cool': {
    Single: { price: 11499, old: 15999 },
    Double: { price: 13499, old: 18999 },
    Queen:  { price: 16499, old: 22999 },
    King:   { price: 18999, old: 25999 },
  },
  'terra-hybrid': {
    Single: { price: 15999, old: 21999 },
    Double: { price: 18999, old: 25999 },
    Queen:  { price: 22999, old: 30999 },
    King:   { price: 26999, old: 35999 },
  },
}

/** Returns the sale price and MRP for a given product + size combination. */
export function priceForSize(productId: string, size: string, basePrice: number, baseMRP: number) {
  const table = sizePricingMap[productId]
  if (table?.[size]) return table[size]
  // Fallback: flat per-step increment for products without a table
  const idx = sizes.indexOf(size)
  const step = 1500
  return { price: basePrice + idx * step, old: baseMRP + idx * step }
}

// ── Offers ────────────────────────────────────────────────────────────────────
const today = new Date().toISOString().slice(0, 10)

export const offers: Offer[] = [
  {
    id: 'sale-35',
    title: 'Up to 35% off — The Sleep Sale',
    description: 'Save big on our bestselling orthopedic and memory foam mattresses. Limited period offer.',
    type: 'percent',
    value: 35,
    productIds: ['align', 'cloud', 'duo'],
    maxDiscount: 5000,
    startDate: '2024-11-01',
    endDate: '2025-12-31',
    image: '/images/mattress-0.webp',
    badge: 'UP TO 35% OFF',
    active: true,
  },
  {
    id: 'combo-mattress-pillow',
    title: 'Mattress + Pillow Combo',
    description: 'Buy any mattress and get the Float Sleep Pillow at 40% off. Add both to cart and use code.',
    type: 'combo',
    value: 40,
    code: 'SLEEP20',
    productIds: ['align', 'cloud', 'terra', 'duo', 'drift'],
    bundleWith: ['float'],
    minOrderValue: 8000,
    startDate: '2024-10-01',
    endDate: '2025-12-31',
    image: '/images/category-2.webp',
    badge: 'COMBO DEAL',
    active: true,
  },
  {
    id: 'combo-mattress-protector',
    title: 'Mattress + Protector Bundle',
    description: 'Protect your new mattress from day one. Add a Guard Mattress Protector at 50% off with any mattress.',
    type: 'bundle',
    value: 50,
    code: 'REST10',
    productIds: ['align', 'cloud', 'terra', 'duo', 'drift', 'align-pro', 'cloud-cool', 'terra-hybrid'],
    bundleWith: ['guard', 'guard-pro'],
    minOrderValue: 7000,
    startDate: '2025-01-01',
    endDate: '2025-12-31',
    image: '/images/category-4.webp',
    badge: 'BUNDLE & SAVE',
    active: true,
  },
  {
    id: 'new-arrivals-flat',
    title: '₹1,500 off New Arrivals',
    description: 'Flat ₹1,500 off on the Drift Pocket Spring and Terra Hybrid — our two newest additions.',
    type: 'flat',
    value: 1500,
    code: 'NEW1500',
    productIds: ['drift', 'terra-hybrid'],
    startDate: '2025-06-01',
    endDate: '2025-12-31',
    image: '/images/mattress-2.webp',
    badge: '₹1,500 FLAT OFF',
    active: true,
  },
  {
    id: 'clearance-accessories',
    title: 'Accessories Clearance — up to 30% off',
    description: 'Clear our warehouse. Percale sheets, throws, toppers and more at clearance prices.',
    type: 'clearance',
    value: 30,
    categoryIds: ['Sleep Accessories', 'Mattress Protectors'],
    startDate: '2025-05-01',
    endDate: '2025-09-30',
    image: '/images/category-5.webp',
    badge: 'CLEARANCE',
    active: true,
  },
]

/** Returns only currently active, non-expired offers */
export function activeOffers(): Offer[] {
  return offers.filter(o => {
    if (!o.active) return false
    if (today < o.startDate) return false
    if (today > o.endDate) return false
    return true
  })
}

/** Returns active offers that apply to a given product */
export function offersForProduct(productId: string, category: string): Offer[] {
  return activeOffers().filter(o =>
    (!o.productIds?.length && !o.categoryIds?.length) ||
    o.productIds?.includes(productId) ||
    o.categoryIds?.includes(category)
  )
}

// ── EMI rates ─────────────────────────────────────────────────────────────────
export const emiPlans = [
  { months: 3,  rate: 0,    label: 'No-cost EMI — 3 months' },
  { months: 6,  rate: 0,    label: 'No-cost EMI — 6 months' },
  { months: 9,  rate: 1.5,  label: '9 months @ 1.5% p.m.' },
  { months: 12, rate: 1.5,  label: '12 months @ 1.5% p.m.' },
  { months: 18, rate: 1.75, label: '18 months @ 1.75% p.m.' },
  { months: 24, rate: 2.0,  label: '24 months @ 2% p.m.' },
]

/** Monthly instalment for a loan amount with flat interest */
export function emiMonthly(principal: number, months: number, ratePercent: number): number {
  if (ratePercent === 0) return Math.ceil(principal / months)
  const r = ratePercent / 100
  return Math.ceil((principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1))
}
