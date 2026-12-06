import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { formatINR } from '../data/products'
import { KineticText } from '../components/animations/KineticText'

export const AccountPage: React.FC = () => {
  const { demoAccount, signOutDemo, demoOrders, wishlist, vipMember, joinVipNothingClub } =
    useStore()

  return (
    <div className="pt-28 sm:pt-32 pb-24 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#171717]/15 pb-8">
          <div>
            <p className="font-ui text-[11px] tracking-[0.2em] text-[#8A8984] uppercase">
              OPTIONAL FRONTEND DEMO ACCOUNT
            </p>
            <KineticText
              as="h1"
              text={demoAccount ? demoAccount.name : 'Public Guest Explorer'}
              className="mt-3 font-display text-4xl sm:text-6xl leading-none"
            />
          </div>
          {demoAccount ? (
            <button
              type="button"
              onClick={signOutDemo}
              className="border border-[#171717] px-5 py-3 font-ui text-xs tracking-[0.14em] uppercase hover:bg-[#171717] hover:text-[#F4F1E8] cursor-pointer"
            >
              Sign Out Demo Profile
            </button>
          ) : (
            <Link
              to="/auth"
              className="inline-flex items-center gap-2 bg-[#171717] px-5 py-3 font-ui text-xs tracking-[0.14em] text-[#F4F1E8] uppercase hover:bg-[#B6F33A] hover:text-[#171717]"
            >
              <span>Create Optional Demo Alias</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-[#171717]/15 bg-[#FAF8F2] p-6">
            <div className="font-ui text-[10px] tracking-[0.18em] text-[#8A8984] uppercase">
              VIP NOTHING CLUB
            </div>
            <div className="mt-2 font-display text-2xl">
              {vipMember ? 'Founding Nobody' : 'Unclaimed Tier'}
            </div>
            {!vipMember && (
              <button
                type="button"
                onClick={joinVipNothingClub}
                className="mt-4 bg-[#B6F33A] px-4 py-2 font-ui text-xs uppercase border border-[#171717] cursor-pointer"
              >
                Claim Free Status
              </button>
            )}
          </div>

          <div className="border border-[#171717]/15 bg-[#FAF8F2] p-6">
            <div className="font-ui text-[10px] tracking-[0.18em] text-[#8A8984] uppercase">
              SAVED WISHLIST
            </div>
            <div className="mt-2 font-display text-2xl">{wishlist.length} Objects</div>
            <Link to="/wishlist" className="mt-3 inline-block font-ui text-xs uppercase underline">
              Open Wishlist →
            </Link>
          </div>

          <div className="border border-[#171717]/15 bg-[#FAF8F2] p-6">
            <div className="font-ui text-[10px] tracking-[0.18em] text-[#8A8984] uppercase">
              DEMO ORDERS
            </div>
            <div className="mt-2 font-display text-2xl">{demoOrders.length} Records</div>
            <Link to="/track-order" className="mt-3 inline-block font-ui text-xs uppercase underline">
              Track Orders →
            </Link>
          </div>
        </div>

        <div className="mt-12 border border-[#171717]/15 bg-[#FAF8F2] p-6 sm:p-8">
          <h2 className="font-display text-2xl">Recent Fictional Orders</h2>
          <div className="mt-4 divide-y divide-[#171717]/12">
            {demoOrders.map((o) => (
              <div key={o.orderId} className="flex flex-wrap items-center justify-between gap-4 py-4 text-sm">
                <div>
                  <span className="font-ui font-semibold">{o.orderId}</span>
                  <span className="ml-3 text-[#8A8984]">{o.status}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-ui tabular-nums">{formatINR(o.total)}</span>
                  <Link
                    to={`/track-order?id=${encodeURIComponent(o.orderId)}`}
                    className="font-ui text-xs uppercase underline"
                  >
                    Inspect →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
