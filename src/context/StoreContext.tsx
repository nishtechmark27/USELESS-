import React, { createContext, useContext, useEffect, useState } from 'react'
import type { CartItem, DemoAccount, DemoOrder, Product } from '../types'
import { getProductBySlug } from '../data/products'

interface FlyAnimationItem {
  id: number
  image: string
  productName: string
  category?: string
  startX: number
  startY: number
  destX: number
  destY: number
}

const VALID_PROMOS: Record<string, { rate: number; label: string }> = {
  NOTHING10: { rate: 0.1, label: '10% Existential Waiver' },
  ZERO20: { rate: 0.2, label: '20% Pure Void Discount' }
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

interface StoreContextValue {
  cart: CartItem[]
  wishlist: string[]
  compareSlugs: string[]
  recentlyViewed: string[]
  demoOrders: DemoOrder[]
  demoAccount: DemoAccount | null
  vipMember: boolean
  newsletterSubscribed: boolean
  flyingItems: FlyAnimationItem[]
  cartTargetRef: React.MutableRefObject<HTMLElement | null>
  isCartDrawerOpen: boolean
  setIsCartDrawerOpen: (open: boolean) => void
  addToCart: (product: Product, quantity?: number, originRect?: DOMRect | null) => void
  updateCartQuantity: (slug: string, quantity: number) => void
  removeFromCart: (slug: string) => void
  clearCart: () => void
  cartCount: number
  cartSubtotal: number
  promoCode: string | null
  promoDiscount: number
  shippingCost: number
  cartTotal: number
  applyPromoCode: (code: string) => { ok: boolean; message: string }
  clearPromoCode: () => void
  toggleWishlist: (slug: string) => void
  isWishlisted: (slug: string) => boolean
  toggleCompare: (slug: string) => void
  isCompared: (slug: string) => boolean
  clearCompare: () => void
  markViewed: (slug: string) => void
  placeDemoOrder: (payload: {
    customerName: string
    customerEmail: string
    shippingCity: string
    shippingAddress: string
  }) => DemoOrder
  getDemoOrder: (orderId: string) => DemoOrder | undefined
  signInDemo: (name: string, email: string) => void
  signOutDemo: () => void
  joinVipNothingClub: () => void
  subscribeNewsletter: () => void
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined)

const STORAGE_KEYS = {
  CART: 'useless_cart_v1',
  WISHLIST: 'useless_wishlist_v1',
  COMPARE: 'useless_compare_v1',
  VIEWED: 'useless_viewed_v1',
  ORDERS: 'useless_demo_orders_v1',
  ACCOUNT: 'useless_demo_account_v1',
  VIP: 'useless_vip_club_v1',
  NEWSLETTER: 'useless_newsletter_v1'
}

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = readStorage<{ slug: string; quantity: number }[]>(STORAGE_KEYS.CART, [])
    return saved
      .map((entry) => {
        const product = getProductBySlug(entry.slug)
        return product ? { product, quantity: Math.max(1, entry.quantity) } : null
      })
      .filter((item): item is CartItem => Boolean(item))
  })

  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.WISHLIST, ['luxury-air-box'])
  )

  const [compareSlugs, setCompareSlugs] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.COMPARE, ['premium-brick', 'luxury-air-box'])
  )

  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.VIEWED, [])
  )

  const [demoOrders, setDemoOrders] = useState<DemoOrder[]>(() =>
    readStorage<DemoOrder[]>(STORAGE_KEYS.ORDERS, [])
  )

  const [promoCode, setPromoCode] = useState<string | null>(() =>
    readStorage<string | null>('useless_promo_v1', null)
  )

  const [demoAccount, setDemoAccount] = useState<DemoAccount | null>(() =>
    readStorage<DemoAccount | null>(STORAGE_KEYS.ACCOUNT, null)
  )

  const [vipMember, setVipMember] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.VIP, false)
  )

  const [newsletterSubscribed, setNewsletterSubscribed] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.NEWSLETTER, false)
  )

  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false)
  const [flyingItems, setFlyingItems] = useState<FlyAnimationItem[]>([])
  const cartTargetRef = React.useRef<HTMLElement | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.CART,
        JSON.stringify(cart.map((c) => ({ slug: c.product.slug, quantity: c.quantity })))
      )
    } catch {
      // ignore storage quota errors
    }
  }, [cart])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist))
    } catch {}
  }, [wishlist])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.COMPARE, JSON.stringify(compareSlugs))
    } catch {}
  }, [compareSlugs])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.VIEWED, JSON.stringify(recentlyViewed))
    } catch {}
  }, [recentlyViewed])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(demoOrders))
    } catch {}
  }, [demoOrders])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ACCOUNT, JSON.stringify(demoAccount))
    } catch {}
  }, [demoAccount])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.VIP, JSON.stringify(vipMember))
    } catch {}
  }, [vipMember])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.NEWSLETTER, JSON.stringify(newsletterSubscribed))
    } catch {}
  }, [newsletterSubscribed])

  useEffect(() => {
    try {
      localStorage.setItem('useless_promo_v1', JSON.stringify(promoCode))
    } catch {}
  }, [promoCode])

  const addToCart = (product: Product, quantity = 1, originRect?: DOMRect | null) => {
    const safeQty = Math.min(99, Math.max(1, Math.floor(quantity) || 1))
    setCart((prev) => {
      const existing = prev.find((i) => i.product.slug === product.slug)
      if (existing) {
        return prev.map((i) =>
          i.product.slug === product.slug
            ? { ...i, quantity: Math.min(99, i.quantity + safeQty) }
            : i
        )
      }
      return [...prev, { product, quantity: safeQty }]
    })

    if (originRect && typeof window !== 'undefined') {
      const targetRect = cartTargetRef.current?.getBoundingClientRect()
      const destX = targetRect ? targetRect.left + targetRect.width / 2 : window.innerWidth - 72
      const destY = targetRect ? targetRect.top + targetRect.height / 2 : 34
      const animId = Date.now() + Math.random()
      setFlyingItems((prev) => [
        ...prev,
        {
          id: animId,
          image: product.image,
          productName: product.name,
          category: product.category,
          startX: originRect.left + originRect.width / 2,
          startY: originRect.top + originRect.height / 2,
          destX,
          destY
        }
      ])
      window.setTimeout(() => {
        setFlyingItems((prev) => prev.filter((item) => item.id !== animId))
      }, 900)
    }
  }

  const updateCartQuantity = (slug: string, quantity: number) => {
    const nextQty = Math.floor(quantity)
    if (nextQty <= 0) {
      removeFromCart(slug)
      return
    }
    const clamped = Math.min(99, nextQty)
    setCart((prev) => prev.map((i) => (i.product.slug === slug ? { ...i, quantity: clamped } : i)))
  }

  const removeFromCart = (slug: string) => {
    setCart((prev) => prev.filter((i) => i.product.slug !== slug))
  }

  const clearCart = () => setCart([])

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  const activePromo = promoCode ? VALID_PROMOS[promoCode] : undefined
  const promoDiscount = activePromo ? Math.round(cartSubtotal * activePromo.rate) : 0
  const discountedSubtotal = Math.max(0, cartSubtotal - promoDiscount)
  const shippingCost = cart.length === 0 ? 0 : discountedSubtotal >= 25000 ? 0 : 499
  const cartTotal = discountedSubtotal + shippingCost

  const applyPromoCode = (code: string) => {
    const normalized = code.trim().toUpperCase()
    if (!normalized) {
      return { ok: false, message: 'Enter a promo code (e.g. NOTHING10 or ZERO20).' }
    }
    const found = VALID_PROMOS[normalized]
    if (!found) {
      return { ok: false, message: `Code "${normalized}" is not recognized. Try NOTHING10 or ZERO20.` }
    }
    setPromoCode(normalized)
    return { ok: true, message: `Applied ${normalized} — ${found.label}.` }
  }

  const clearPromoCode = () => setPromoCode(null)

  const toggleWishlist = (slug: string) => {
    setWishlist((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    )
  }

  const isWishlisted = (slug: string) => wishlist.includes(slug)

  const toggleCompare = (slug: string) => {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug)
      if (prev.length >= 4) return [...prev.slice(1), slug]
      return [...prev, slug]
    })
  }

  const isCompared = (slug: string) => compareSlugs.includes(slug)
  const clearCompare = () => setCompareSlugs([])

  const markViewed = (slug: string) => {
    setRecentlyViewed((prev) => [slug, ...prev.filter((s) => s !== slug)].slice(0, 6))
  }

  const placeDemoOrder = (payload: {
    customerName: string
    customerEmail: string
    shippingCity: string
    shippingAddress: string
  }): DemoOrder => {
    if (cart.length === 0) {
      throw new Error('Cannot place an order with an empty bag.')
    }
    const cleanName = payload.customerName.trim()
    const cleanEmail = payload.customerEmail.trim()
    const cleanCity = payload.shippingCity.trim()
    const cleanAddress = payload.shippingAddress.trim()

    if (cleanName.length < 2 || !EMAIL_REGEX.test(cleanEmail) || cleanCity.length < 2 || cleanAddress.length < 5) {
      throw new Error('Invalid recipient or address fields.')
    }

    const orderId = `USL-2026-${String(Math.floor(1000 + Math.random() * 9000))}`
    const items = cart.map((item) => ({
      slug: item.product.slug,
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity,
      image: item.product.image
    }))
    const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0)
    const activePromoEntry = promoCode ? VALID_PROMOS[promoCode] : undefined
    const discount = activePromoEntry ? Math.round(subtotal * activePromoEntry.rate) : 0
    const afterDiscount = Math.max(0, subtotal - discount)
    const shipping = afterDiscount >= 25000 ? 0 : 499
    const total = afterDiscount + shipping

    const newOrder: DemoOrder = {
      orderId,
      createdAt: new Date().toISOString(),
      customerName: cleanName,
      customerEmail: cleanEmail,
      shippingCity: cleanCity,
      shippingAddress: cleanAddress,
      items,
      subtotal,
      ironyFee: 0,
      discount,
      shippingCost: shipping,
      promoCode: activePromoEntry ? promoCode || undefined : undefined,
      total,
      status: 'LOCAL DEMO SIMULATION RECORDED'
    }
    setDemoOrders((prev) => [newOrder, ...prev])
    clearCart()
    setPromoCode(null)
    return newOrder
  }

  const getDemoOrder = (orderId: string) =>
    demoOrders.find((o) => o.orderId.toLowerCase() === orderId.toLowerCase())

  const signInDemo = (name: string, email: string) => {
    setDemoAccount({
      name: name.trim() || 'Distinguished Nobody',
      email: email.trim() || 'nobody@useless.demo',
      memberId: `VOID-${Math.floor(1000 + Math.random() * 9000)}`,
      tier: 'VIP NOTHING CLUB — FOUNDING NOBODY',
      joinedAt: new Date().toISOString()
    })
  }

  const signOutDemo = () => setDemoAccount(null)
  const joinVipNothingClub = () => setVipMember(true)
  const subscribeNewsletter = () => setNewsletterSubscribed(true)

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        compareSlugs,
        recentlyViewed,
        demoOrders,
        demoAccount,
        vipMember,
        newsletterSubscribed,
        flyingItems,
        cartTargetRef,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartSubtotal,
        promoCode,
        promoDiscount,
        shippingCost,
        cartTotal,
        applyPromoCode,
        clearPromoCode,
        toggleWishlist,
        isWishlisted,
        toggleCompare,
        isCompared,
        clearCompare,
        markViewed,
        placeDemoOrder,
        getDemoOrder,
        signInDemo,
        signOutDemo,
        joinVipNothingClub,
        subscribeNewsletter
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
