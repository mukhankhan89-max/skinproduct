import { Product } from '../types';

export const products: Product[] = [
  // --- CLEANSERS ---
  {
    id: 'purifying-gel-cleanser',
    name: 'Purifying Gel Cleanser',
    subtitle: 'Deep Clean & Balance',
    category: 'Cleansers',
    price: 3800,
    originalPrice: 4500,
    discount: '15% OFF',
    rating: 4.9,
    reviewsCount: 142,
    image: '/public/assets/aistudio/image_f5898f73.png', // updated uploaded image 1
    images: [
      '/public/assets/aistudio/image_f5898f73.png',
      '/public/assets/aistudio/image_db350e65.png'
    ],
    badge: 'Bestseller',
    description: 'A refreshing botanical gel cleanser infused with green tea and centella asiatica that gently lifts impurities and excess oil while preserving the skin moisture barrier.',
    ingredients: ['Centella Asiatica', 'Green Tea Extract', 'Panthenol', 'Glycerin', 'Aloe Leaf Juice'],
    benefits: ['Deeply purifies pores', 'Calms redness and irritation', 'Non-stripping hydration', 'Balances sebum production'],
    howToUse: 'Gently massage a small amount onto damp skin in circular motions. Rinse thoroughly with lukewarm water. Use morning and night.',
    skinType: ['All Skin Types', 'Oily Skin', 'Combination Skin'],
    skinConcerns: ['Excess Oil', 'Blemishes', 'Sensitivity'],
    volume: '150ml e 5.07 fl.oz',
    inStock: true,
    isBestseller: true
  },
  {
    id: 'gentle-daily-face-wash',
    name: 'Gentle Daily Face Wash',
    subtitle: 'Nourishing & Soothing',
    category: 'Cleansers',
    price: 3500,
    rating: 4.8,
    reviewsCount: 98,
    image: '/public/assets/aistudio/image_db350e65.png', // updated uploaded image 5
    images: [
      '/public/assets/aistudio/image_db350e65.png',
      '/public/assets/aistudio/image_f5898f73.png'
    ],
    description: 'Ultra-gentle creamy face wash formulated with botanical amino acids to cleanse delicate skin without disrupting the natural pH balance.',
    ingredients: ['Amino Acid Complex', 'Chamomile Extract', 'Allantoin', 'Sweet Almond Oil'],
    benefits: ['Maintains skin barrier', 'Soothes reactive skin', 'Silky soft finish'],
    howToUse: 'Work into a rich lather with wet hands and massage over face. Rinse clean with water.',
    skinType: ['Sensitive', 'Dry', 'Normal'],
    skinConcerns: ['Dryness', 'Redness', 'Sensitivity'],
    volume: '120ml e 4.06 fl.oz',
    inStock: true
  },
  {
    id: 'green-tea-cleanser',
    name: 'Green Tea Clarifying Cleanser',
    subtitle: 'Antioxidant Rich Formula',
    category: 'Cleansers',
    price: 3950,
    rating: 4.7,
    reviewsCount: 76,
    image: '/public/assets/aistudio/image_db350e65.png', // updated
    images: [
      '/public/assets/aistudio/image_db350e65.png'
    ],
    description: 'Enriched with organic Japanese green tea leaves and antioxidants to detoxify environmental stress and pollutants.',
    ingredients: ['Matcha Green Tea', 'White Willow Bark', 'Niacinamide'],
    benefits: ['Fights free radicals', 'Refines pore appearance', 'Energizes dull complexion'],
    howToUse: 'Massage onto dry or damp face for 60 seconds. Rinse thoroughly.',
    skinType: ['Oily', 'Combination', 'Dull'],
    skinConcerns: ['Pollution Damage', 'Large Pores', 'Dullness'],
    volume: '150ml e 5.07 fl.oz',
    inStock: true
  },

  // --- SERUMS ---
  {
    id: 'niacinamide-10-serum',
    name: 'Niacinamide 10% Serum',
    subtitle: 'Brighten • Refine • Clarify',
    category: 'Serums',
    price: 4800,
    originalPrice: 5600,
    discount: '14% OFF',
    rating: 5.0,
    reviewsCount: 310,
    image: '/public/assets/aistudio/image_f0a5caa8.png', // updated uploaded image 2
    images: [
      '/public/assets/aistudio/image_f0a5caa8.png',
      '/public/assets/aistudio/image_4249832a.png'
    ],
    badge: 'Top Rated',
    description: 'High-potency 10% niacinamide and zinc serum designed to minimize enlarged pores, fade dark spots, and smooth uneven skin texture.',
    ingredients: ['Niacinamide (Vitamin B3) 10%', 'Zinc PCA', 'Hyaluronic Acid', 'Botanical Extracts'],
    benefits: ['Minimizes pore visibility', 'Fades hyperpigmentation', 'Regulates excess sebum', 'Improves skin elasticity'],
    howToUse: 'Apply 3-4 drops to clean face and neck morning and evening before moisturizing.',
    skinType: ['All Skin Types', 'Oily', 'Combination', 'Uneven Texture'],
    skinConcerns: ['Dark Spots', 'Pores', 'Uneven Tone'],
    volume: '30ml e 1.01 fl.oz',
    inStock: true,
    isBestseller: true
  },
  {
    id: 'vitamin-c-brightening-serum',
    name: 'Vitamin C Brightening Serum',
    subtitle: 'Radiance & Antioxidant Defense',
    category: 'Serums',
    price: 5200,
    rating: 4.9,
    reviewsCount: 215,
    image: '/public/assets/aistudio/image_4249832a.png', // updated uploaded image 4
    images: [
      '/public/assets/aistudio/image_4249832a.png'
    ],
    badge: 'New Formula',
    description: 'Advanced 15% Vitamin C serum infused with Kakadu plum and ferulic acid for maximum luminosity and collagen stimulation.',
    ingredients: ['L-Ascorbic Acid 15%', 'Kakadu Plum', 'Ferulic Acid', 'Vitamin E'],
    benefits: ['Instantly brightens dull skin', 'Fades sun spots', 'Boosts collagen production'],
    howToUse: 'Apply every morning to dry, cleansed face. Follow with sunscreen.',
    skinType: ['All Skin Types', 'Dull', 'Mature'],
    skinConcerns: ['Dullness', 'Fine Lines', 'Sun Damage'],
    volume: '30ml e 1.01 fl.oz',
    inStock: true,
    isNewArrival: true
  },
  {
    id: 'hyaluronic-acid-serum',
    name: 'Hyaluronic Acid 2% + B5',
    subtitle: 'Deep Hydration & Plumping',
    category: 'Serums',
    price: 4500,
    rating: 4.8,
    reviewsCount: 184,
    image: '/public/assets/aistudio/image_2cba383c.png', // updated uploaded image 6
    images: [
      '/public/assets/aistudio/image_2cba383c.png'
    ],
    description: 'Multi-molecular weight hyaluronic acid draws moisture deep into the epidermis for 72-hour sustained hydration and bouncy, dewy skin.',
    ingredients: ['Multi-Molecular Hyaluronic Acid', 'Vitamin B5', 'Sodium PCA', 'Rose Water'],
    benefits: ['Intense multi-depth hydration', 'Plumps fine lines', 'Restores moisture balance'],
    howToUse: 'Apply to slightly damp skin for optimal moisture binding.',
    skinType: ['Dehydrated', 'Dry', 'All Skin Types'],
    skinConcerns: ['Dehydration', 'Fine Lines', 'Tightness'],
    volume: '30ml e 1.01 fl.oz',
    inStock: true
  },
  {
    id: 'centella-repair-serum',
    name: 'Centella Repair Serum',
    subtitle: 'Calm • Heal • Strengthen',
    category: 'Serums',
    price: 4900,
    rating: 4.9,
    reviewsCount: 112,
    image: '/public/assets/aistudio/image_2cba383c.png', // updated
    images: [
      '/public/assets/aistudio/image_2cba383c.png'
    ],
    description: 'Soothing cica serum designed to rapidly repair compromised skin barriers and calm inflammatory flare-ups.',
    ingredients: ['Madecassoside', 'Centella Asiatica 70%', 'Ceramide NP', 'Beta-Glucan'],
    benefits: ['Repairs damaged skin barrier', 'Relieves stinging and redness', 'Accelerates healing'],
    howToUse: 'Massage gently into irritated or sensitive areas morning and night.',
    skinType: ['Sensitive', 'Compromised Barrier', 'Acne-Prone'],
    skinConcerns: ['Redness', 'Irritation', 'Barrier Damage'],
    volume: '30ml e 1.01 fl.oz',
    inStock: true
  },

  // --- MOISTURIZERS ---
  {
    id: 'deep-hydration-water-cream',
    name: 'Deep Hydration Water Cream',
    subtitle: 'Hydrate • Plump • Refresh',
    category: 'Moisturizers',
    price: 5400,
    originalPrice: 6200,
    discount: '13% OFF',
    rating: 5.0,
    reviewsCount: 420,
    image: '/public/assets/aistudio/image_0df4d810.png', // updated uploaded image 3
    images: [
      '/public/assets/aistudio/image_0df4d810.png'
    ],
    badge: 'Award Winner',
    description: 'Our iconic lightweight gel-cream bursting with botanical hydration, green tea water, and squalane. Melts instantly into skin for a dewy glass-skin finish without stickiness.',
    ingredients: ['Green Tea Leaf Water', 'Plant Squalane', 'Ceramide Complex', 'Peptides', 'Niacinamide'],
    benefits: ['Delivers 48-hour moisture surge', 'Locks in skin barrier lipids', 'Leaves zero greasy residue', 'Improves skin bounce'],
    howToUse: 'Smooth an even layer over face and neck as the final step in your routine before sunscreen or sleep.',
    skinType: ['All Skin Types', 'Combination', 'Dehydrated'],
    skinConcerns: ['Dryness', 'Dullness', 'Loss of Firmness'],
    volume: '50ml e 1.7 fl.oz',
    inStock: true,
    isBestseller: true,
    isNewArrival: true
  },
  {
    id: 'barrier-repair-moisturizer',
    name: 'Barrier Repair Moisturizer',
    subtitle: 'Nourish • Protect • Restore',
    category: 'Moisturizers',
    price: 5800,
    rating: 4.9,
    reviewsCount: 165,
    image: '/public/assets/aistudio/image_0df4d810.png', // updated
    images: [
      '/public/assets/aistudio/image_0df4d810.png'
    ],
    description: 'Rich yet breathable comforting cream packed with essential ceramides, fatty acids, and botanical oils to rebuild stressed skin.',
    ingredients: ['Ceramide NP, AP, EOP', 'Cholesterol', 'Shea Butter', 'Centella Asiatica'],
    benefits: ['Reinforces lipid barrier', 'Protects against environmental aggressors', 'Deeply comforting'],
    howToUse: 'Warm a pea-sized amount between fingertips and press gently into skin.',
    skinType: ['Dry', 'Sensitive', 'Mature'],
    skinConcerns: ['Dryness', 'Flakiness', 'Weak Barrier'],
    volume: '50ml e 1.7 fl.oz',
    inStock: true
  },
  {
    id: 'daily-glow-cream',
    name: 'Daily Glow Vitamin Cream',
    subtitle: 'Radiance & Smooth Texture',
    category: 'Moisturizers',
    price: 5100,
    rating: 4.7,
    reviewsCount: 89,
    image: '/public/assets/aistudio/image_0df4d810.png', // updated
    images: [
      '/public/assets/aistudio/image_0df4d810.png'
    ],
    description: 'Energizing daily moisturizer infused with botanical vitamins and fruit extracts to revive tired complexions.',
    ingredients: ['Vitamin C & E', 'Green Tea Extract', 'Jojoba Esters'],
    benefits: ['Improves radiance', 'Smooths rough patches', 'Lightweight daily wear'],
    howToUse: 'Apply morning and evening to face and neck.',
    skinType: ['All Skin Types', 'Dull'],
    skinConcerns: ['Dullness', 'Fatigue'],
    volume: '50ml e 1.7 fl.oz',
    inStock: true
  },

  // --- SUNSCREENS ---
  {
    id: 'daily-sheer-sunscreen-spf-50',
    name: 'Daily Sheer Sunscreen SPF 50',
    subtitle: 'UVA/UVB Protection • Broad Spectrum',
    category: 'Sunscreens',
    price: 4600,
    originalPrice: 5300,
    discount: '13% OFF',
    rating: 4.9,
    reviewsCount: 290,
    image: '/public/assets/aistudio/image_171645f3.png', // updated uploaded image 7/8
    images: [
      '/public/assets/aistudio/image_171645f3.png'
    ],
    badge: 'Essential',
    description: 'Featherlight invisible broad-spectrum SPF 50+ PA++++ sunscreen infused with centella and green tea. Zero white cast, non-greasy, and doubles as an ideal makeup primer.',
    ingredients: ['Zinc Oxide', 'Titanium Dioxide', 'Centella Asiatica', 'Green Tea Leaf Extract', 'Hyaluronic Acid'],
    benefits: ['Broad spectrum UVA/UVB shield', 'Invisible finish with zero white cast', 'Soothes while protecting', 'Reef safe formula'],
    howToUse: 'Apply generously as the final step of your morning skincare routine 15 minutes before sun exposure. Reapply every 2 hours.',
    skinType: ['All Skin Types', 'Sensitive', 'Oily'],
    skinConcerns: ['Sun Protection', 'Premature Aging', 'Hyperpigmentation'],
    volume: '50ml e 1.69 fl.oz',
    inStock: true,
    isBestseller: true
  },
  {
    id: 'invisible-uv-protection-spf-50',
    name: 'Invisible UV Essence SPF 50',
    subtitle: 'Weightless Hydrating Shield',
    category: 'Sunscreens',
    price: 4900,
    rating: 4.8,
    reviewsCount: 134,
    image: '/public/assets/aistudio/image_171645f3.png', // updated
    images: [
      '/public/assets/aistudio/image_171645f3.png'
    ],
    description: 'Water-gel sunscreen essence that feels like refreshing skincare while providing maximum UV defense.',
    ingredients: ['Chemical UV Filters', 'Aloe Vera', 'Hyaluronic Acid', 'Niacinamide'],
    benefits: ['Cooling sensation', 'Fast absorbing', 'No greasy sheen'],
    howToUse: 'Pump coin-sized amount and spread evenly over face and exposed areas.',
    skinType: ['All Skin Types', 'Dehydrated'],
    skinConcerns: ['Sun Protection', 'Dryness'],
    volume: '50ml e 1.69 fl.oz',
    inStock: true
  },

  // --- FACE MASKS ---
  {
    id: 'matcha-detox-clay-mask',
    name: 'Matcha Detox Clay Mask',
    subtitle: 'Detoxify • Purify • Renew',
    category: 'Face Masks',
    price: 4200,
    originalPrice: 4900,
    discount: '14% OFF',
    rating: 4.9,
    reviewsCount: 205,
    image: '/public/assets/aistudio/image_57077785.png', // updated uploaded image 9
    images: [
      '/public/assets/aistudio/image_57077785.png'
    ],
    badge: 'Popular',
    description: 'Purifying French green clay and antioxidant-rich organic Japanese matcha mask that draws out deep-seated impurities, tightens pores, and revives tired skin without over-drying.',
    ingredients: ['French Green Clay', 'Matcha Green Tea', 'Kaolin', 'Green Tea Seed Oil', 'Vitamin E'],
    benefits: ['Deep pore detoxification', 'Absorbs excess sebum', 'Smooths skin texture', 'Calms inflammation'],
    howToUse: 'Apply an even layer to clean skin, avoiding eye area. Leave on for 10-15 minutes until almost dry. Rinse gently with warm water. Use 1-2 times weekly.',
    skinType: ['Oily', 'Combination', 'Congested'],
    skinConcerns: ['Clogged Pores', 'Blackheads', 'Dullness'],
    volume: '100g e 3.52 oz',
    inStock: true,
    isBestseller: true
  },
  {
    id: 'hydrating-botanical-mask',
    name: 'Hydrating Botanical Sleep Mask',
    subtitle: 'Overnight Moisture Renewal',
    category: 'Face Masks',
    price: 4600,
    rating: 4.8,
    reviewsCount: 95,
    image: '/public/assets/aistudio/image_57077785.png', // updated
    images: [
      '/public/assets/aistudio/image_57077785.png'
    ],
    description: 'Leave-on overnight gel mask infused with botanical extracts and squalane to recharge moisture while you sleep.',
    ingredients: ['Squalane', 'Cucumber Extract', 'Hyaluronic Acid', 'Chamomile'],
    benefits: ['Intensive overnight hydration', 'Woke up with glowing skin', 'Soothes fatigue'],
    howToUse: 'Apply a generous layer as the final step before bed. Rinse off in the morning.',
    skinType: ['Dry', 'Dehydrated', 'Tired Skin'],
    skinConcerns: ['Dehydration', 'Dullness'],
    volume: '100g e 3.52 oz',
    inStock: true
  },

  // --- FACIAL OILS ---
  {
    id: 'glow-boost-facial-oil',
    name: 'Glow Boost Facial Oil',
    subtitle: 'Nourish • Radiate • Protect',
    category: 'Facial Oils',
    price: 6200,
    originalPrice: 7200,
    discount: '14% OFF',
    rating: 5.0,
    reviewsCount: 230,
    image: '/public/assets/aistudio/image_58e078d1.png', // updated uploaded image 10/11
    images: [
      '/public/assets/aistudio/image_58e078d1.png'
    ],
    badge: 'Luxury Pick',
    description: 'A luxurious botanical oil blend of squalane, rosehip, jojoba, and vitamin E that imparts an exquisite golden hour glow and seals in supreme nourishment.',
    ingredients: ['Plant Squalane', 'Organic Rosehip Oil', 'Golden Jojoba Oil', 'Vitamin E', 'Green Tea Seed Oil'],
    benefits: ['Unmatched luminous glow', 'Locks in active serums', 'Nourishes lipid barrier', 'Fast-absorbing dry oil feel'],
    howToUse: 'Warm 2-3 drops in palms and gently press onto face and neck as the last step in your routine or mix with your moisturizer.',
    skinType: ['All Skin Types', 'Dry', 'Dull', 'Mature'],
    skinConcerns: ['Dryness', 'Dullness', 'Fine Lines'],
    volume: '30ml e 1.01 fl.oz',
    inStock: true,
    isBestseller: true,
    isNewArrival: true
  },
  {
    id: 'botanical-recovery-oil',
    name: 'Botanical Recovery Night Oil',
    subtitle: 'Regenerate & Rebalance',
    category: 'Facial Oils',
    price: 6500,
    rating: 4.9,
    reviewsCount: 88,
    image: '/public/assets/aistudio/image_58e078d1.png', // updated
    images: [
      '/public/assets/aistudio/image_58e078d1.png'
    ],
    description: 'Potent overnight treatment oil infused with calming botanical extracts to restore elasticity and repair daily skin stress.',
    ingredients: ['Evening Primrose Oil', 'Blue Tansy', 'Squalane', 'Lavender Extract'],
    benefits: ['Reduces overnight redness', 'Enhances suppleness', 'Calming aroma'],
    howToUse: 'Apply 3-4 drops to face and neck at night.',
    skinType: ['Dry', 'Sensitive', 'Stressed Skin'],
    skinConcerns: ['Redness', 'Aging', 'Dryness'],
    volume: '30ml e 1.01 fl.oz',
    inStock: true
  }
];

export const categories = [
  {
    name: 'Cleansers',
    count: '3 Products',
    image: '/public/assets/aistudio/image_f5898f73.png',
    description: 'Gentle purifying washes'
  },
  {
    name: 'Serums',
    count: '4 Products',
    image: '/public/assets/aistudio/image_f0a5caa8.png',
    description: 'Targeted active treatments'
  },
  {
    name: 'Moisturizers',
    count: '3 Products',
    image: '/public/assets/aistudio/image_0df4d810.png',
    description: 'Deep hydration & barrier repair'
  },
  {
    name: 'Sunscreens',
    count: '2 Products',
    image: '/public/assets/aistudio/image_171645f3.png',
    description: 'Broad spectrum UV defense'
  },
  {
    name: 'Face Masks',
    count: '2 Products',
    image: '/public/assets/aistudio/image_57077785.png',
    description: 'Detoxifying & soothing rituals'
  },
  {
    name: 'Facial Oils',
    count: '2 Products',
    image: '/public/assets/aistudio/image_58e078d1.png',
    description: 'Luminous nutrient boosters'
  }
];
