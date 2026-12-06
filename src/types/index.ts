export type ProductCategory =
  | 'Architectural Weight'
  | 'Atmospheric Goods'
  | 'Silent Tech'
  | 'Void Stationery'
  | 'Motorsport Absurdia'
  | 'Surreal Couture'

export type MotionSignature =
  | 'monolith-drop'
  | 'orbital-spin'
  | 'buoyant-float'
  | 'tactile-snap'
  | 'pendulum-sway'
  | 'gyro-sweep'

export interface ProductAngle {
  id: string
  label: string
  src: string
  caption: string
  filterClass?: string
}

export interface ProductSpec {
  label: string
  value: string
}

export interface Product {
  id: string
  slug: string
  sku: string
  name: string
  subtitle: string
  price: number
  category: ProductCategory
  collectionId: string
  badge?: 'NEW ARRIVAL' | 'BEST SELLER' | 'LIMITED EDITION' | 'OBJECT OF THE MONTH'
  isNewArrival?: boolean
  isBestSeller?: boolean
  isLimitedEdition?: boolean
  limitedEditionCount?: string
  availabilityLabel: string
  shortDescription: string
  detailedDescription: string
  whyItExists: string
  originStory: string
  uselessScore: number
  pointlessRating: string
  certificateSerial: string
  image: string
  angles: ProductAngle[]
  specifications: ProductSpec[]
  materialsAndDimensions: string[]
  whatsIncluded: string[]
  careInstructions: string[]
  shippingSummary: string
  relatedSlugs: string[]
  accentNote: string
  motionSignature?: MotionSignature
}

export interface Collection {
  id: string
  slug: string
  title: string
  category: ProductCategory
  tagline: string
  description: string
  curatorNote: string
  featuredProductSlug: string
  objectCount: number
}

export interface JournalArticle {
  id: string
  slug: string
  issue: string
  title: string
  subtitle: string
  category: string
  date: string
  readTime: string
  author: string
  image: string
  excerpt: string
  body: string[]
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface DemoOrder {
  orderId: string
  createdAt: string
  customerName: string
  customerEmail: string
  shippingCity: string
  shippingAddress: string
  items: {
    slug: string
    name: string
    price: number
    quantity: number
    image: string
  }[]
  subtotal: number
  ironyFee: number
  discount?: number
  shippingCost?: number
  promoCode?: string
  total: number
  status:
    | 'CEREMONIALLY ACKNOWLEDGED'
    | 'PONDERING DISPATCH'
    | 'TRANSCENDENTALLY DELIVERED'
    | 'LOCAL DEMO SIMULATION RECORDED'
}

export interface DemoAccount {
  name: string
  email: string
  memberId: string
  tier: 'VIP NOTHING CLUB — FOUNDING NOBODY'
  joinedAt: string
}
