import React, { createContext, useContext } from 'react'
import type { CartItem, DemoAccount, DemoOrder, Product } from '../types'

export interface FlyAnimationItem {
  id: number
  image: string
  productName: string
  category?: string
  startX: number
  startY: number
  destX: number
  destY: number
}

export interface StoreContextValue {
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

export const StoreContext = createContext<StoreContextValue | undefined>(undefined)

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
