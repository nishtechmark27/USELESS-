import React from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Plus, Minus, Trash2, ArrowRight } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { formatINR } from '../../data/products'
import { ProductBadgeEmblem } from '../product/ProductBadgeEmblem'

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    promoDiscount,
    shippingCost,
    cartTotal
  } = useStore()

  return (
    <AnimatePresence>
      {isCartDrawerOpen && (
        <div className="fixed inset-0 z-[90] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartDrawerOpen(false)}
            className="fixed inset-0 bg-[#171717]/60 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Shopping Bag Drawer"
            className="relative z-10 flex h-full w-full max-w-md flex-col justify-between border-l border-[#171717] bg-[#F4F1E8] text-[#171717]"
          >
            <div className="flex items-center justify-between border-b border-[#171717]/15 px-6 py-5">
              <div>
                <p className="font-ui text-[10px] tracking-[0.2em] text-[#8A8984] uppercase">
                  FRONTEND DEMO BAG
                </p>
                <h2 className="font-display text-2xl">Your Nothing Bag</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartDrawerOpen(false)}
                aria-label="Close bag drawer"
                className="flex h-9 w-9 items-center justify-center border border-[#171717]/20 hover:bg-[#171717] hover:text-[#F4F1E8] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <p className="font-display text-2xl">Appropriately Empty.</p>
                  <p className="mt-2 max-w-xs text-sm text-[#55544F]">
                    Your bag currently holds authentic nothing. Browse our collection to add curated nothing instead.
                  </p>
                  <Link
                    to="/shop"
                    onClick={() => setIsCartDrawerOpen(false)}
                    className="mt-6 inline-flex items-center gap-2 bg-[#171717] px-5 py-3 font-ui text-xs tracking-[0.16em] text-[#F4F1E8] uppercase hover:bg-[#B6F33A] hover:text-[#171717] transition-colors"
                  >
                    <span>Explore Objects</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-5">
                  {cart.map(({ product, quantity }) => (
                    <div
                      key={product.slug}
                      className="flex gap-4 border-b border-[#171717]/12 pb-5"
                    >
                      <Link
                        to={`/product/${product.slug}`}
                        onClick={() => setIsCartDrawerOpen(false)}
                        className="h-24 w-20 shrink-0 overflow-hidden bg-[#EAE5D7]"
                      >
                        <ProductBadgeEmblem
                          name={product.name}
                          sku={product.sku}
                          category={product.category}
                          className="h-full w-full"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              to={`/product/${product.slug}`}
                              onClick={() => setIsCartDrawerOpen(false)}
                              className="font-display text-lg leading-tight hover:underline"
                            >
                              {product.name}
                            </Link>
                            <p className="font-ui text-[10px] tracking-[0.14em] text-[#8A8984] uppercase mt-0.5">
                              {product.uselessScore}% Useless
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.slug)}
                            aria-label={`Remove ${product.name}`}
                            className="text-[#8A8984] hover:text-[#171717] cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#171717]/25">
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(product.slug, quantity - 1)}
                              aria-label={`Decrease quantity of ${product.name}`}
                              className="flex h-7 w-7 items-center justify-center hover:bg-[#EAE5D7] cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-3 font-ui text-xs tabular-nums">{quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(product.slug, quantity + 1)}
                              aria-label={`Increase quantity of ${product.name}`}
                              className="flex h-7 w-7 items-center justify-center hover:bg-[#EAE5D7] cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="font-ui text-sm font-semibold tabular-nums">
                            {formatINR(product.price * quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-[#171717]/15 bg-[#FAF8F2] px-6 py-5">
                <div className="space-y-1.5 font-ui text-xs tracking-[0.12em] text-[#8A8984] uppercase">
                  <div className="flex items-center justify-between">
                    <span>Subtotal</span>
                    <span className="font-medium text-[#171717] tabular-nums">
                      {formatINR(cartSubtotal)}
                    </span>
                  </div>
                  {promoDiscount > 0 && (
                    <div className="flex items-center justify-between text-[#171717]">
                      <span>Promo Waiver</span>
                      <span className="tabular-nums">-{formatINR(promoDiscount)}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span>Insured Void Crate</span>
                    <span className="tabular-nums">
                      {shippingCost === 0 ? 'FREE' : formatINR(shippingCost)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#171717]/15 pt-2 text-[#171717]">
                    <span className="font-semibold">Demo Total</span>
                    <span className="text-base font-semibold tabular-nums">{formatINR(cartTotal)}</span>
                  </div>
                </div>
                <p className="mt-1.5 text-[11px] text-[#8A8984]">
                  Frontend demonstration only. No payment is processed.
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <Link
                    to="/cart"
                    onClick={() => setIsCartDrawerOpen(false)}
                    className="flex items-center justify-center border border-[#171717] py-3 font-ui text-xs tracking-[0.14em] uppercase hover:bg-[#EAE5D7] transition-colors"
                  >
                    View Bag
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={() => setIsCartDrawerOpen(false)}
                    className="flex items-center justify-center bg-[#171717] py-3 font-ui text-xs tracking-[0.14em] text-[#B6F33A] uppercase hover:bg-[#B6F33A] hover:text-[#171717] transition-colors"
                  >
                    Demo Checkout →
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
