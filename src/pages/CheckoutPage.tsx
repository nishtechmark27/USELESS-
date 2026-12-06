import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AlertCircle, ArrowLeft, ShieldAlert, CreditCard } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { formatINR } from '../data/products'
import { KineticText } from '../components/animations/KineticText'
import { IconMorphButton } from '../components/buttons/UselessButtons'
import { ProductBadgeEmblem } from '../components/product/ProductBadgeEmblem'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    promoCode,
    promoDiscount,
    shippingCost,
    cartTotal,
    placeDemoOrder,
    demoAccount
  } = useStore()
  const navigate = useNavigate()

  const [name, setName] = useState(demoAccount?.name || '')
  const [email, setEmail] = useState(demoAccount?.email || '')
  const [city, setCity] = useState('')
  const [address, setAddress] = useState('')
  const [ackDemo, setAckDemo] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const submitOrder = () => {
    if (submitting) return false
    if (cart.length === 0) {
      setError('Cannot complete simulation with an empty shopping bag.')
      return false
    }
    const cleanName = name.trim()
    const cleanEmail = email.trim()
    const cleanCity = city.trim()
    const cleanAddress = address.trim()

    if (cleanName.length < 2) {
      setError('Please enter a recipient name (at least 2 characters).')
      return false
    }
    if (!EMAIL_RE.test(cleanEmail)) {
      setError('Please enter a valid email address (e.g. collector@studio.com).')
      return false
    }
    if (cleanCity.length < 2 || cleanAddress.length < 5) {
      setError('Please enter both a city and a full street address (min 5 characters).')
      return false
    }
    if (!ackDemo) {
      setError('Please confirm the simulation notice checkbox before recording a demo order.')
      return false
    }

    setError('')
    setSubmitting(true)
    window.setTimeout(() => {
      try {
        const order = placeDemoOrder({
          customerName: cleanName,
          customerEmail: cleanEmail,
          shippingCity: cleanCity,
          shippingAddress: cleanAddress
        })
        navigate(`/order-confirmation/${order.orderId}`)
      } catch (err) {
        setSubmitting(false)
        setError(err instanceof Error ? err.message : 'Unable to record demo order.')
      }
    }, 900)
    return true
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    submitOrder()
  }

  return (
    <div className="pt-28 sm:pt-32 pb-24 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="border border-[#171717] bg-[#B6F33A] p-4 sm:p-5 flex items-start gap-3">
          <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5 text-[#171717]" />
          <div className="text-xs sm:text-sm text-[#171717]">
            <strong className="font-ui uppercase tracking-[0.12em]">
              FRONTEND DEMONSTRATION ONLY:
            </strong>{' '}
            No payment gateway, backend database, or real shipment exists. Submitting this form creates a local browser confirmation preview only.
          </div>
        </div>

        <div className="mt-8 border-b border-[#171717]/15 pb-6">
          <KineticText
            as="h1"
            text="Demo Checkout"
            className="font-display text-4xl sm:text-6xl leading-none"
          />
        </div>

        {cart.length === 0 && !submitting ? (
          <div className="mt-10 border border-[#171717]/15 bg-[#FAF8F2] p-10 text-center">
            <h2 className="font-display text-3xl">No items in your demo bag.</h2>
            <p className="mt-2 text-sm text-[#55544F]">
              Add at least one useless artifact before running the checkout demonstration.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 bg-[#171717] px-6 py-3.5 font-ui text-xs tracking-[0.16em] text-[#F4F1E8] uppercase hover:bg-[#B6F33A] hover:text-[#171717]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return to Catalog</span>
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-5" noValidate>
              <h2 className="font-display text-2xl">1. Fictional Recipient Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="chk-name" className="block font-ui text-xs uppercase tracking-[0.12em] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Kabir Minimal"
                    className="w-full border border-[#171717]/30 bg-[#FAF8F2] px-4 py-3 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="chk-email" className="block font-ui text-xs uppercase tracking-[0.12em] mb-1.5">
                    Email (Demo Only)
                  </label>
                  <input
                    id="chk-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@nothing.demo"
                    className="w-full border border-[#171717]/30 bg-[#FAF8F2] px-4 py-3 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="chk-city" className="block font-ui text-xs uppercase tracking-[0.12em] mb-1.5">
                    City
                  </label>
                  <input
                    id="chk-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Mumbai / Bengaluru / Zurich"
                    className="w-full border border-[#171717]/30 bg-[#FAF8F2] px-4 py-3 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="chk-address" className="block font-ui text-xs uppercase tracking-[0.12em] mb-1.5">
                    Imaginary Street Address
                  </label>
                  <input
                    id="chk-address"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="42 Brutalist Lane"
                    className="w-full border border-[#171717]/30 bg-[#FAF8F2] px-4 py-3 text-sm"
                  />
                </div>
              </div>

              <div className="border border-[#171717]/20 bg-[#EAE5D7]/60 p-5">
                <div className="font-ui text-xs tracking-[0.14em] uppercase">
                  2. Local Browser Simulation Confirmation
                </div>
                <p className="mt-2 text-sm text-[#55544F]">
                  No real payment API or merchant processor is connected. Totals reflect real-time client math only.
                </p>
                <label className="mt-4 flex items-start gap-2.5 text-sm text-[#171717] cursor-pointer">
                  <input
                    id="chk-ack-demo"
                    type="checkbox"
                    checked={ackDemo}
                    onChange={(e) => setAckDemo(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[#171717] cursor-pointer"
                  />
                  <span>
                    I understand this records a strictly local browser simulation and does not execute any real charge or purchase.
                  </span>
                </label>
              </div>

              {error && (
                <div role="alert" className="flex items-center gap-2 border border-red-700 bg-red-50 p-3 text-sm text-red-800">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <IconMorphButton
                type="button"
                label="SIMULATE DEMO ORDER PLACEMENT →"
                successLabel="DEMO CONFIRMED!"
                icon={<CreditCard className="h-4 w-4" />}
                onAction={submitOrder}
                className="w-full"
              />
            </form>

            <aside className="lg:col-span-5 border border-[#171717]/20 bg-[#FAF8F2] p-6 h-fit">
              <h2 className="font-display text-2xl">Items in Demo Order</h2>
              <div className="mt-4 divide-y divide-[#171717]/12">
                {cart.map(({ product, quantity }) => (
                  <div key={product.slug} className="flex items-center justify-between gap-3 py-3 text-sm">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 shrink-0 overflow-hidden bg-[#EAE5D7]">
                        <ProductBadgeEmblem
                          name={product.name}
                          sku={product.sku}
                          category={product.category}
                          className="h-full w-full"
                        />
                      </div>
                      <div>
                        <div className="font-medium">{product.name}</div>
                        <div className="font-ui text-[11px] text-[#8A8984]">Qty {quantity}</div>
                      </div>
                    </div>
                    <span className="font-ui tabular-nums">{formatINR(product.price * quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 space-y-2 border-t border-[#171717]/20 pt-4 text-sm">
                <div className="flex items-center justify-between text-[#55544F]">
                  <span>Subtotal</span>
                  <span className="font-ui tabular-nums">{formatINR(cartSubtotal)}</span>
                </div>
                {promoDiscount > 0 && (
                  <div className="flex items-center justify-between text-[#171717]">
                    <span>Promo ({promoCode})</span>
                    <span className="font-ui tabular-nums">-{formatINR(promoDiscount)}</span>
                  </div>
                )}
                <div className="flex items-center justify-between text-[#55544F]">
                  <span>Insured Void Crate</span>
                  <span className="font-ui tabular-nums">
                    {shippingCost === 0 ? 'FREE' : formatINR(shippingCost)}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-[#171717]/15 pt-2 font-ui font-semibold">
                  <span>Demo Total</span>
                  <span className="text-lg tabular-nums">{formatINR(cartTotal)}</span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  )
}
