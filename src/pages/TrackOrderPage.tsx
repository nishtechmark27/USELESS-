import React, { useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Search, Check } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { formatINR } from '../data/products'
import { KineticText } from '../components/animations/KineticText'

const STAGES = [
  { label: 'Conceptually Contemplated', done: true, note: 'Order acknowledged in browser localStorage.' },
  { label: 'Inspected for Zero Utility', done: true, note: 'Confirmed to have 0% practical benefit.' },
  { label: 'Packed in Fictional Tissue', done: true, note: 'Surrounded by curated empty space.' },
  { label: 'Imaginary Transit', done: false, note: 'Will remain purely theoretical forever.' }
]

export const TrackOrderPage: React.FC = () => {
  const [searchParams] = useSearchParams()
  const { demoOrders, getDemoOrder } = useStore()
  const [queryId, setQueryId] = useState(searchParams.get('id') || demoOrders[0]?.orderId || '')
  const [activeOrderId, setActiveOrderId] = useState(queryId)

  const order = getDemoOrder(activeOrderId)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setActiveOrderId(queryId.trim())
  }

  return (
    <div className="pt-28 sm:pt-32 pb-24 px-4 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="border-b border-[#171717]/15 pb-8">
          <p className="font-ui text-[11px] tracking-[0.2em] text-[#8A8984] uppercase">
            FRONTEND DEMONSTRATION TRACKER
          </p>
          <KineticText
            as="h1"
            text="Track Your Order"
            className="mt-3 font-display text-4xl sm:text-6xl leading-none"
          />
          <p className="mt-4 max-w-2xl text-base text-[#55544F]">
            Enter a demo order ID generated during checkout, or select one of your local browser demo orders below.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-3 max-w-xl">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8A8984]" />
              <input
                type="text"
                value={queryId}
                onChange={(e) => setQueryId(e.target.value)}
                aria-label="Demo order ID"
                className="w-full border border-[#171717]/30 bg-[#FAF8F2] pl-10 pr-4 py-3 font-ui text-sm"
              />
            </div>
            <button
              type="submit"
              className="bg-[#171717] px-6 py-3 font-ui text-xs tracking-[0.16em] text-[#F4F1E8] uppercase hover:bg-[#B6F33A] hover:text-[#171717] transition-colors cursor-pointer"
            >
              Track Demo
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="font-ui text-[10px] tracking-[0.16em] text-[#8A8984] uppercase">
              Recent Demo IDs:
            </span>
            {demoOrders.slice(0, 4).map((o) => (
              <button
                key={o.orderId}
                type="button"
                onClick={() => {
                  setQueryId(o.orderId)
                  setActiveOrderId(o.orderId)
                }}
                className="border border-[#171717]/20 bg-[#FAF8F2] px-2.5 py-1 font-ui text-xs hover:bg-[#B6F33A] cursor-pointer"
              >
                {o.orderId}
              </button>
            ))}
          </div>
        </div>

        {order ? (
          <div className="mt-10 border border-[#171717]/20 bg-[#FAF8F2] p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#171717]/15 pb-5">
              <div>
                <div className="font-ui text-xs text-[#8A8984] uppercase">Order {order.orderId}</div>
                <h2 className="font-display text-3xl">{order.status}</h2>
              </div>
              <div className="text-right font-ui text-sm">
                <div>{order.customerName}</div>
                <div className="text-[#8A8984]">{order.shippingCity}</div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {STAGES.map((stage, i) => (
                <div
                  key={stage.label}
                  className={`border p-4 ${
                    stage.done
                      ? 'border-[#171717] bg-[#F4F1E8]'
                      : 'border-[#171717]/15 bg-[#EAE5D7]/40 opacity-75'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-ui text-[10px] tracking-[0.16em] text-[#8A8984]">
                      STAGE 0{i + 1}
                    </span>
                    {stage.done && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#B6F33A] border border-[#171717]">
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 font-display text-lg">{stage.label}</h3>
                  <p className="mt-1.5 text-xs text-[#55544F]">{stage.note}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-[#171717]/15 pt-5 flex items-center justify-between text-sm">
              <span>Demo Valuation: {formatINR(order.total)}</span>
              <Link to="/shop" className="font-ui text-xs uppercase underline underline-offset-4">
                Acquire More Nothing →
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-10 border border-[#171717]/15 bg-[#FAF8F2] p-10 text-center">
            <h2 className="font-display text-3xl">Demo Order ID not found locally.</h2>
            <p className="mt-2 text-sm text-[#55544F]">
              Try <code className="bg-[#EAE5D7] px-1.5 py-0.5">USL-2026-0001</code> or complete a Demo Checkout first.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
