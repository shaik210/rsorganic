export type ProductVariant = {
  label: string
  price: number
}

export type StoreProduct = {
  id: string
  name: string
  collectionIds: string[]
  description: string
  ingredients: string[]
  howToUse: string
  image: string
  variants: ProductVariant[]
  inStock: boolean
  rating?: number
  reviewsCount?: number
  badge?: string
  benefits?: string[]
}

export type WholesaleLead = {
  id: string
  businessName: string
  city: string
  phone: string
  estimatedQuantity: string
  createdAt: string
}

export type StoreSettings = {
  announcement: string
  primaryWhatsapp: string
  secondaryPhone: string
}

export type CartLine = {
  productId: string
  variantIndex: number
  quantity: number
}

export const collections = [
  {
    id: 'healthy-hair-essentials',
    name: 'Healthy Hair Essentials',
    short: 'Herbal rituals for stronger, softer-feeling hair.',
    image: '/products/rs-hair-oil.jpg',
  },
  {
    id: 'advance-fairness',
    name: 'Advance Fairness',
    short: 'A considered collection for an even-looking glow.',
    image: '/products/saffron-pigmented-lip-balm.jpg',
  },
  {
    id: 'blessed-sidr-range',
    name: 'Blessed Sidr Range',
    short: 'Rooted in time-honoured herbal care.',
    image: '/products/herbal-wash-shampoo.jpg',
  },
  {
    id: 'tan-free-glow',
    name: 'Tan Free Glow',
    short: 'A fresh, herb-led body care ritual.',
    image: '/products/de-tan-body-wash.jpg',
  },
  {
    id: 'face-washes',
    name: 'Face Washes Collection',
    short: 'Gentle botanical cleansing, coming soon.',
    image: '/products/regrowth-hair-serum.jpg',
  },
  {
    id: 'lip-care-studio',
    name: 'Lip Care Studio',
    short: 'Plant-inspired balms for everyday comfort.',
    image: '/products/beetroot-lip-balm.jpg',
  },
  {
    id: 'eye-elegance',
    name: 'Eye Elegance',
    short: 'Thoughtful care for lashes and eyes.',
    image: '/products/lash-up-growth-serum.jpg',
  },
  {
    id: 'moroccan-rituals',
    name: 'Moroccan Rituals',
    short: 'A slow, sensorial moment for your self-care shelf.',
    image: '/products/rs-hair-oil.jpg',
  },
] as const

export const initialProducts: StoreProduct[] = [
  {
    id: 'herbal-wash-shampoo',
    name: 'Herbal Wash Shampoo',
    collectionIds: ['blessed-sidr-range', 'healthy-hair-essentials', 'moroccan-rituals'],
    description: 'A traditional Sunnah-inspired herbal wash formulated with real Sidr and 15+ herbs to gently clarify scalp and restore natural softness.',
    ingredients: ['Sidr (Lote Tree)', '15+ Wild Herbs', 'Amla', 'Reetha', 'Shikakai', 'Pure Botanical Extracts'],
    howToUse: 'Work a generous amount through wet hair and scalp. Massage gently for 2–3 minutes to activate botanicals, then rinse thoroughly.',
    image: '/products/herbal-wash-shampoo.jpg',
    rating: 4.9,
    reviewsCount: 142,
    badge: 'Sidr Enriched',
    benefits: ['Scalp Clarifying', 'Root Strengthening', 'Zero Sulfates'],
    variants: [
      { label: '100ML', price: 299 },
      { label: '250ML', price: 599 },
      { label: '500ML', price: 999 },
    ],
    inStock: true,
  },
  {
    id: 'rs-hair-oil',
    name: 'RS Hair Oil',
    collectionIds: ['healthy-hair-essentials', 'blessed-sidr-range', 'moroccan-rituals'],
    description: 'Our heritage cold-infused hair elixir with 15+ slow-macerated herbs to stop excessive hair fall, deeply nourish follicles, and promote lustrous growth.',
    ingredients: ['15+ Heritage Herbs', 'Cold-Pressed Sesame Oil', 'Virgin Coconut Oil', 'Castor Oil', 'Sidr Infusion', 'Botanical Extracts'],
    howToUse: 'Warm a few drops between palms, massage gently into scalp using circular motions, and leave for at least 1 hour or overnight before washing.',
    image: '/products/rs-hair-oil.jpg',
    rating: 5.0,
    reviewsCount: 236,
    badge: 'Bestseller',
    benefits: ['Controls Hair Fall', 'Scalp Circulation', 'Visible Volume'],
    variants: [
      { label: '100ML', price: 399 },
      { label: '200ML', price: 699 },
      { label: '500ML', price: 1499 },
    ],
    inStock: true,
  },
  {
    id: 'regrowth-hair-serum',
    name: 'Regrowth Hair Serum',
    collectionIds: ['healthy-hair-essentials'],
    description: 'A concentrated herbal scalp therapy that targets thinning hairlines, partings, and sparse areas with rapid-absorbing botanical bio-actives.',
    ingredients: ['Herbal Peptides', 'Fenugreek Seed Extract', 'Rosemary Oil', 'Aloe Leaf Juice', 'Botanical Gels'],
    howToUse: 'Part hair into sections and dispense 4–6 drops directly along scalp. Lightly tap and massage with fingertips. No rinsing required.',
    image: '/products/regrowth-hair-serum.jpg',
    rating: 4.8,
    reviewsCount: 89,
    badge: 'Intensive Therapy',
    benefits: ['Targets Thinning', 'Fast Absorbing', 'Nightly Ritual'],
    variants: [
      { label: '30ML', price: 499 },
      { label: '60ML', price: 849 },
    ],
    inStock: true,
  },
  {
    id: 'de-tan-body-wash',
    name: 'De-Tan Body Wash',
    collectionIds: ['tan-free-glow', 'advance-fairness'],
    description: 'A revitalizing herbal shower wash powered by natural brightening enzymes to gently lift tan and environmental dullness while locking in natural hydration.',
    ingredients: ['Licorice Extract', 'Wild Turmeric', 'Botanical Cleansers', 'Almond Oil', 'Citrus Peel Actives'],
    howToUse: 'Lather onto wet skin with a gentle loofah or palms. Let rest on skin for 60 seconds to allow herbs to work, then rinse with warm water.',
    image: '/products/de-tan-body-wash.jpg',
    rating: 4.9,
    reviewsCount: 114,
    badge: 'Glow Ritual',
    benefits: ['Gently Lifts Tan', 'Brightens Complexion', 'Non-Drying'],
    variants: [
      { label: '100ML', price: 349 },
      { label: '250ML', price: 649 },
      { label: '500ML', price: 999 },
    ],
    inStock: true,
  },
  {
    id: 'lash-up-growth-serum',
    name: 'Lash Up Eyelashes Growth Serum',
    collectionIds: ['eye-elegance'],
    description: 'A nutrient-dense botanical lash and brow enhancer crafted to encourage fuller, longer-looking lashes with comfortable nightly application.',
    ingredients: ['Castor Seed Oil', 'Vitamin E', 'Brahmi Infusion', 'Almond Oil', 'Herbal Extracts'],
    howToUse: 'Using the precision applicator, trace a thin line along the upper lash roots before bedtime on clean, dry eyes.',
    image: '/products/lash-up-growth-serum.jpg',
    rating: 4.9,
    reviewsCount: 97,
    badge: 'Lash Enhancer',
    benefits: ['Fuller Lashes', 'Zero Eye Stinging', 'Clean Formula'],
    variants: [
      { label: '10ML', price: 399 },
      { label: '30ML', price: 899 },
    ],
    inStock: true,
  },
  {
    id: 'noor-ul-aen-mascara',
    name: 'Noor Ul-Aen Mascara',
    collectionIds: ['eye-elegance'],
    description: 'An everyday mineral mascara enriched with nourishing botanical oils, offering smudge-resistant definition and natural lash lift.',
    ingredients: ['Natural Mineral Pigments', 'Herbal Extracts', 'Plant Waxes', 'Zero Parabens', 'Zero Silicone'],
    howToUse: 'Sweep the wand from the base of lashes upward in gentle zig-zag motions. Reapply a second coat for added flutter.',
    image: '/products/noor-ul-aen-mascara.jpg',
    rating: 4.8,
    reviewsCount: 76,
    badge: 'Clean Beauty',
    benefits: ['Zero Clumps', 'Gentle on Eyes', 'Easy Warm Water Wash'],
    variants: [{ label: '10ML', price: 599 }],
    inStock: true,
  },
  {
    id: 'pomegranate-lip-balm',
    name: 'Pomegranate Lip Balm',
    collectionIds: ['lip-care-studio'],
    description: 'A lush, fruit-infused botanical butter balm that seals in moisture while giving lips a natural rosy translucent flush.',
    ingredients: ['Pomegranate Seed Oil', 'Shea Butter', 'Beeswax', 'Sweet Almond Oil', 'Vitamin E'],
    howToUse: 'Smooth generously over lips. Reapply throughout the day for continuous hydration and natural tint.',
    image: '/products/pomegranate-lip-balm.jpg',
    rating: 4.9,
    reviewsCount: 165,
    badge: 'Subtle Tint',
    benefits: ['Deep Moisture', 'Natural Rosy Tint', '100% Edible Oils'],
    variants: [
      { label: '5G', price: 199 },
      { label: '10G', price: 349 },
    ],
    inStock: true,
  },
  {
    id: 'beetroot-lip-balm',
    name: 'Beetroot Lip Balm',
    collectionIds: ['lip-care-studio'],
    description: 'Handcrafted with dehydrated beetroot extract and nourishing plant butters, delivering deep barrier repair and a healthy berry stain.',
    ingredients: ['Beetroot Extract', 'Cocoa Butter', 'Beeswax', 'Jojoba Oil', 'Botanical Waxes'],
    howToUse: 'Glide a thin layer over dry lips. Build up for a slightly deeper natural berry blush.',
    image: '/products/beetroot-lip-balm.jpg',
    rating: 4.9,
    reviewsCount: 182,
    badge: 'Popular Favorite',
    benefits: ['Natural Berry Blush', 'Softens Lip Cracks', 'Antioxidant Rich'],
    variants: [
      { label: '5G', price: 199 },
      { label: '10G', price: 349 },
    ],
    inStock: true,
  },
  {
    id: 'butter-lip-balm',
    name: 'Butter Lip Balm',
    collectionIds: ['lip-care-studio'],
    description: 'An ultra-soothing, melt-on-contact raw butter treatment that cushions chapped lips without stickiness or artificial aromas.',
    ingredients: ['Raw Mango Butter', 'Organic Shea Butter', 'Virgin Coconut Oil', 'Pure Carnauba Wax'],
    howToUse: 'Apply whenever lips feel taut or dry. Ideal as an intensive overnight lip sleep mask.',
    image: '/products/butter-lip-balm.jpg',
    rating: 5.0,
    reviewsCount: 98,
    badge: 'Barrier Repair',
    benefits: ['Intense Conditioning', 'Non-Sticky', 'Night Lip Mask'],
    variants: [
      { label: '5G', price: 199 },
      { label: '10G', price: 349 },
    ],
    inStock: true,
  },
  {
    id: 'saffron-pigmented-lip-balm',
    name: 'Saffron Pigmented Lip Balm',
    collectionIds: ['lip-care-studio', 'advance-fairness'],
    description: 'Enriched with authentic Kashmiri saffron and golden plant oils to soothe lip pigmentation, restore natural radiance, and soften texture.',
    ingredients: ['Kashmiri Mongra Saffron', 'Cold-Pressed Almond Oil', 'Beeswax', 'Plant Butters'],
    howToUse: 'Apply day and night. Consistent use helps gently lighten tobacco, tea, or sun-induced dark lips.',
    image: '/products/saffron-pigmented-lip-balm.jpg',
    rating: 5.0,
    reviewsCount: 153,
    badge: 'Royal Saffron',
    benefits: ['Fades Lip Darkness', 'Kashmiri Saffron', 'Silky Glow'],
    variants: [
      { label: '10G', price: 299 },
      { label: '20G', price: 499 },
    ],
    inStock: true,
  },
]

export const initialSettings: StoreSettings = {
  announcement: '✦ Sunnah-Inspired Herbal Care • 10,000+ Happy Customers Worldwide • Direct From Manufacturer ✦',
  primaryWhatsapp: '8639261791',
  secondaryPhone: '7569661791',
}

export const heroPoster = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_52sniu52sniu52sn.png-EDukmpgDKTCIFfyJs9MbRgjHwSZ9I7.webp'
export const desktopHeroVideo = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/gemini_generated_video_c88b8411-RoB7fCkC89oSO1ufx9dHlcMoN5Onhr.mp4'
export const mobileHeroVideo = '/videos/gemini_generated_video_a848ca8f.mp4'

export type Testimonial = {
  id: string
  name: string
  location: string
  rating: number
  verifiedBuyer: boolean
  purchasedProduct: string
  category: 'hair' | 'lip' | 'lash'
  quote: string
  review: string
  timeframe: string
  avatarInitial: string
}

export const testimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Amina Begum',
    location: 'Shaikpet, Hyderabad',
    rating: 5,
    verifiedBuyer: true,
    purchasedProduct: 'RS Herbal Hair Oil & Sidr Wash',
    category: 'hair',
    quote: 'Hair fall reduced by more than 80% within four weeks.',
    review: 'I was dealing with severe post-partum hair fall and tried countless commercial shampoos with zero change. Roots to Soul changed everything for me. The Sidr wash clarifies gently without stripping, and the hair oil smells purely like authentic herbs. My bathroom drain is finally clear!',
    timeframe: 'Patron for 6 months • Reordered 3x',
    avatarInitial: 'A',
  },
  {
    id: 'test-2',
    name: 'Dr. Farhana Siddiqui',
    location: 'Bengaluru, Karnataka',
    rating: 5,
    verifiedBuyer: true,
    purchasedProduct: 'Sidr Intensive Scalp Therapy Drops',
    category: 'hair',
    quote: 'Visible baby hairs along my hairline in just 4 weeks.',
    review: 'As someone who wears hijab long hours in hospital shifts, scalp congestion and temple thinning were constant struggles. These night drops soothe my scalp instantly. The herbal cooling feeling and pure Sidr infusion have brought back real density. Highly recommended to all sisters.',
    timeframe: 'Verified Buyer • 4 bottles used',
    avatarInitial: 'F',
  },
  {
    id: 'test-3',
    name: 'Zehra Khan',
    location: 'Dubai, UAE',
    rating: 5,
    verifiedBuyer: true,
    purchasedProduct: 'Beetroot & Pomegranate Lip Balms',
    category: 'lip',
    quote: 'The only organic lip balm that gives a real natural flush without chemicals.',
    review: 'Ordered from Dubai after seeing recommendations from my cousins in Hyderabad. The natural beetroot tint is gorgeous, deeply moisturizing, and stays on through dry air-conditioned spaces all day. I ordered 5 more tubes as gifts for my family!',
    timeframe: 'International Patron • Repeat Order',
    avatarInitial: 'Z',
  },
  {
    id: 'test-4',
    name: 'Nida Fatima',
    location: 'Bandra, Mumbai',
    rating: 5,
    verifiedBuyer: true,
    purchasedProduct: 'Lash Up Organic Growth Serum',
    category: 'lash',
    quote: 'Noticeably thicker, darker lashes without any stinging.',
    review: 'Unlike commercial lash serums filled with synthetic chemicals that irritate eyes, this cold-pressed botanical formula is completely gentle and genuinely effective. Within three weeks my lashes look naturally curled and much fuller.',
    timeframe: 'Verified Buyer • 3 months',
    avatarInitial: 'N',
  },
  {
    id: 'test-5',
    name: 'Mohammed Rizwan',
    location: 'Secunderabad, Telangana',
    rating: 5,
    verifiedBuyer: true,
    purchasedProduct: 'RS Herbal Hair Oil (500ML Family Pack)',
    category: 'hair',
    quote: 'Our entire household now uses only Roots to Soul.',
    review: 'My mother, wife, and I all use the RS hair oil. It has completely eliminated dry scalp itching and made hair noticeably thicker. Knowing it is prepared locally in Hyderabad with pure Sunnah-inspired herbs in fresh batches gives us total peace of mind.',
    timeframe: 'Family Patron since 2022',
    avatarInitial: 'R',
  },
  {
    id: 'test-6',
    name: 'Tahira Qureshi',
    location: 'London, United Kingdom',
    rating: 5,
    verifiedBuyer: true,
    purchasedProduct: 'Saffron Pigmented Lip Balm & Sidr Shampoo',
    category: 'lip',
    quote: 'The craftsmanship and botanical freshness are exceptional.',
    review: 'Finding genuine Sunnah-inspired Sidr personal care in the UK was nearly impossible until I found Roots to Soul Organic. The Kashmiri saffron lip balm softened pigmentation naturally. Package arrived safely packed and fresh.',
    timeframe: 'International Order • Verified',
    avatarInitial: 'T',
  },
]
