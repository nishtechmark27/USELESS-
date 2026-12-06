import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { CheckCircle2, ArrowRight, PackageCheck } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { formatINR } from '../data/products'
import { KineticText } from '../components/animations/KineticText'

export const OrderConfirmationPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>()
  const { getDemoOrder } = useStore()
  const order = orderId ? getDemoOrder(orderId) : undefined

  if (!order) {
    return (
      <div className="pt-28 sm:pt-32 pb-24 px-4 sm:px-8">
        <div className="mx-auto max-w-3xl border-2 border-[#171717] bg-[#FAF8F2] p-8 sm:p-12 text-center">
          <div className="inline-flex items-center gap-2 bg-[#171717] px-3 py-1 font-ui text-[10px] font-semibold tracking-[0.18em] text-[#B6F33A] uppercase">
            ORDER REFERENCE NOT FOUND
          </div>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl leading-none">
            No simulation record exists for {orderId || 'this route'}.
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#55544F]">
            USELESS™ never fabricates order confirmations. Add objects to your bag and complete the demo checkout form to generate a verified local simulation reference.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-[#171717] px-6 py-3.5 font-ui text-xs tracking-[0.16em] text-[#F4F1E8] uppercase hover:bg-[#B6F33A] hover:text-[#171717]"
            >
              <span>Browse 3D Archive</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/track-order"
              className="inline-flex items-center gap-2 border border-[#171717] px-6 py-3.5 font-ui text-xs tracking-[0.16em] uppercase hover:bg-[#EAE5D7]"
            >
              <span>Track Existing Orders</span>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-28 sm:pt-32 pb-24 px-4 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="border-2 border-[#171717] bg-[#FAF8F2] p-8 sm:p-12">
          <div className="inline-flex items-center gap-2 bg-[#B6F33A] px-3 py-1 font-ui text-[10px] font-semibold tracking-[0.18em] uppercase">
            <CheckCircle2 className="h-4 w-4" />
            <span>FRONTEND DEMO CONFIRMATION — NO REAL ORDER PLACED</span>
          </div>

          <KineticText
            as="h1"
            text="Nothing has been dispatched."
            className="mt-5 font-display text-4xl sm:text-6xl leading-none"
          />
          <p className="mt-4 text-base text-[#55544F]">
            Your fictional demonstration order <strong className="font-ui text-[#171717]">{order.orderId}</strong> has been recorded locally in your browser. Zero money was charged and zero boxes are en route.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-[#171717]/15 py-5 text-sm">
            <div>
              <span className="block font-ui text-[10px] tracking-[0.16em] text-[#8A8984] uppercase">
                Order Reference
              </span>
              <span className="font-ui font-semibold">{order.orderId}</span>
            </div>
            <div>
              <span className="block font-ui text-[10px] tracking-[0.16em] text-[#8A8984] uppercase">
                Recipient (Demo)
              </span>
              <span>{order.customerName}</span>
            </div>
            <div>
              <span className="block font-ui text-[10px] tracking-[0.16em] text-[#8A8984] uppercase">
                Status
              </span>
              <span className="font-ui text-xs">{order.status}</span>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {order.items.map((item) => (
              <div key={item.slug} className="flex items-center justify-between text-sm">
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span className="font-ui tabular-nums">{formatINR(item.price * item.quantity)}</span>
              </div>
            ))}
            <div className="flex items-center justify-between border-t border-[#171717]/15 pt-3 font-ui font-semibold text-base">
              <span>Demo Valuation Total</span>
              <span className="tabular-nums">{formatINR(order.total)}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to={`/track-order?id=${encodeURIComponent(order.orderId)}`}
              className="inline-flex items-center gap-2 bg-[#171717] px-6 py-4 font-ui text-xs tracking-[0.16em] text-[#B6F33A] uppercase hover:bg-[#B6F33A] hover:text-[#171717] border border-[#171717]"
            >
              <PackageCheck className="h-4 w-4" />
              <span>Track Demo Order</span>
            </Link>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 border border-[#171717] px-6 py-4 font-ui text-xs tracking-[0.16em] uppercase hover:bg-[#EAE5D7]"
            >
              <span>Continue Browsing</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
