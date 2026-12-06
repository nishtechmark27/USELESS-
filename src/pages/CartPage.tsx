import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2, ArrowRight, Tag } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { formatINR, products } from '../data/products'
import { KineticText } from '../components/animations/KineticText'
import { ProductBadgeEmblem } from '../components/product/ProductBadgeEmblem'

export const CartPage: React.FC = () => {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    cartSubtotal,
    promoCode,
    promoDiscount,
    shippingCost,
    cartTotal,
    applyPromoCode,
    clearPromoCode
  } = useStore()

  const [promoInput, setPromoInput] = useState('')
  const [promoMsg, setPromoMsg] = useState<{ ok: boolean; text: string } | null>(null)

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const res = applyPromoCode(promoInput)
    setPromoMsg({ ok: res.ok, text: res.message })
    if (res.ok) setPromoInput('')
  }

  return (
    <div className="pt-28 sm:pt-32 pb-24 px-4 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#171717]/15 pb-8">
          <div>
            <p className="font-ui text-[11px] tracking-[0.2em] text-[#8A8984] uppercase">
              FRONTEND DEMO SHOPPING BAG — LOCALSTORAGE PERSISTED
            </p>
            <KineticText
              as="h1"
              text="Shopping Cart"
              className="mt-3 font-display text-4xl sm:text-6xl leading-none"
            />
          </div>
          {cart.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="border border-[#171717]/30 px-4 py-2.5 font-ui text-xs tracking-[0.14em] uppercase hover:bg-[#171717] hover:text-[#F4F1E8] transition-colors cursor-pointer"
            >
              Empty Entire Bag
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="mt-12 border border-[#171717]/15 bg-[#FAF8F2] p-12 text-center">
            <h2 className="font-display text-3xl">Your cart contains pure, unpurchased air.</h2>
            <p className="mt-2 text-sm text-[#55544F]">
              Explore our {products.length} fictional 3D objects to assemble a wonderfully unnecessary demo order.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 bg-[#171717] px-6 py-4 font-ui text-xs tracking-[0.16em] text-[#F4F1E8] uppercase hover:bg-[#B6F33A] hover:text-[#171717]"
            >
              <span>Explore Shop All</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-5">
              {cart.map(({ product, quantity }) => (
                <div
                  key={product.slug}
                  className="flex flex-col sm:flex-row gap-5 border border-[#171717]/15 bg-[#FAF8F2] p-5"
                >
                  <Link
                    to={`/product/${product.slug}`}
                    className="h-36 w-full sm:w-32 shrink-0 overflow-hidden bg-[#EAE5D7]"
                  >
                    <ProductBadgeEmblem
                      name={product.name}
                      sku={product.sku}
                      category={product.category}
                      className="h-full w-full"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="font-ui text-[10px] tracking-[0.16em] text-[#8A8984] uppercase">
                          {product.category} • {product.uselessScore}% Useless
                        </span>
                        <Link
                          to={`/product/${product.slug}`}
                          className="mt-1 block font-display text-2xl hover:underline"
                        >
                          {product.name}
                        </Link>
                        <p className="mt-1 text-sm text-[#55544F]">{product.subtitle}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(product.slug)}
                        aria-label={`Remove ${product.name} from bag`}
                        className="p-1.5 text-[#8A8984] hover:text-[#171717] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#171717]/12 pt-4">
                      <div className="inline-flex items-center border border-[#171717]/25 bg-[#F4F1E8]">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(product.slug, quantity - 1)}
                          aria-label={`Decrease ${product.name} quantity`}
                          className="flex h-9 w-9 items-center justify-center hover:bg-[#EAE5D7] cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-10 text-center font-ui text-xs font-semibold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(product.slug, quantity + 1)}
                          aria-label={`Increase ${product.name} quantity`}
                          className="flex h-9 w-9 items-center justify-center hover:bg-[#EAE5D7] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="block font-ui text-[10px] tracking-[0.12em] text-[#8A8984] uppercase">
                          Line Total
                        </span>
                        <span className="font-ui text-lg font-semibold tabular-nums">
                          {formatINR(product.price * quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary Panel */}
            <aside className="lg:col-span-4 border border-[#171717] bg-[#FAF8F2] p-6 sm:p-8 h-fit">
              <h2 className="font-display text-2xl">Fictional Order Summary</h2>
              <p className="mt-1 font-ui text-[11px] tracking-[0.14em] text-[#8A8984] uppercase">
                DEMO CALCULATION ONLY
              </p>

              <dl className="mt-6 space-y-3 border-y border-[#171717]/15 py-5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#55544F]">Subtotal</dt>
                  <dd className="font-ui font-medium tabular-nums">{formatINR(cartSubtotal)}</dd>
                </div>
                {promoDiscount > 0 && (
                  <div className="flex justify-between text-[#171717]">
                    <dt className="flex items-center gap-2">
                      <span>Promo ({promoCode})</span>
                      <button
                        type="button"
                        onClick={() => {
                          clearPromoCode()
                          setPromoMsg(null)
                        }}
                        className="font-ui text-[10px] underline uppercase cursor-pointer"
                      >
                        Remove
                      </button>
                    </dt>
                    <dd className="font-ui font-medium tabular-nums">-{formatINR(promoDiscount)}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-[#55544F]">Insured Void Crate</dt>
                  <dd className="font-ui tabular-nums">
                    {shippingCost === 0 ? '₹0 (Free above ₹25,000)' : formatINR(shippingCost)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-[#171717]/15 pt-3 text-base font-semibold">
                  <dt>Total (Demo)</dt>
                  <dd className="font-ui tabular-nums">{formatINR(cartTotal)}</dd>
                </div>
              </dl>

              {/* Promo Code Input */}
              <form onSubmit={handlePromoSubmit} className="mt-5">
                <label htmlFor="cart-promo" className="block font-ui text-[10px] tracking-[0.14em] text-[#8A8984] uppercase mb-1.5">
                  Conceptual Promo Code (Try NOTHING10 or ZERO20)
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#8A8984]" />
                    <input
                      id="cart-promo"
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="NOTHING10"
                      className="w-full border border-[#171717]/30 bg-[#F4F1E8] pl-9 pr-3 py-2 font-ui text-xs uppercase"
                    />
                  </div>
                  <button
                    type="submit"
                    className="border border-[#171717] bg-[#171717] px-4 py-2 font-ui text-[11px] tracking-[0.14em] text-[#F4F1E8] uppercase hover:bg-[#B6F33A] hover:text-[#171717] transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoMsg && (
                  <p className={`mt-2 text-xs ${promoMsg.ok ? 'text-[#171717] font-medium' : 'text-red-700'}`}>
                    {promoMsg.text}
                  </p>
                )}
              </form>

              <Link
                to="/checkout"
                className="mt-6 flex w-full items-center justify-center gap-2 bg-[#171717] py-4 font-ui text-xs tracking-[0.18em] text-[#B6F33A] uppercase hover:bg-[#B6F33A] hover:text-[#171717] border border-[#171717] transition-colors"
              >
                <span>Proceed to Demo Checkout →</span>
              </Link>
              <p className="mt-3 text-center text-xs text-[#8A8984]">
                No login required. No payment is ever charged.
              </p>
            </aside>
          </div>
        )}
      </div>
    </div>
  )
}
