import React from 'react'
import { Link } from 'react-router-dom'

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#171717] text-[#F4F1E8] border-t border-[#F4F1E8]/15" data-theme="dark">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 pt-16 pb-10">
        {/* Top Brand + Links Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 border-b border-[#F4F1E8]/15 pb-14">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-block font-display text-4xl sm:text-5xl tracking-tight">
              USELESS<sup className="text-lg text-[#B6F33A] font-ui">™</sup>
            </Link>
            <p className="mt-3 font-ui text-xs tracking-[0.22em] text-[#B6F33A] uppercase">
              THE WORLD'S MOST USELESS COMPANY.
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#B8B6AF]">
              Extraordinary products. Zero purpose. All objects, currencies, certificates, and checkout flows on this site are fictional creative demonstrations.
            </p>

            {/* Required Exact Team Info Block */}
            <div className="mt-7 inline-block border border-[#F4F1E8]/20 bg-[#0E0E0E] px-5 py-4">
              <div className="font-ui text-[11px] tracking-[0.18em] text-[#B6F33A] uppercase">
                Studio Attribution
              </div>
              <div className="mt-1.5 font-ui text-sm text-[#F4F1E8]">
                Team Name: Shadow Company
              </div>
              <div className="mt-0.5 font-ui text-sm text-[#B8B6AF]">
                Team ID: TEAM-26-OO13
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 lg:col-span-7">
            <div>
              <h3 className="font-ui text-[11px] tracking-[0.2em] text-[#8A8984] uppercase">
                Catalog
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><Link to="/shop" className="hover:text-[#B6F33A] transition-colors">Shop All</Link></li>
                <li><Link to="/collections" className="hover:text-[#B6F33A] transition-colors">Collections</Link></li>
                <li><Link to="/new-arrivals" className="hover:text-[#B6F33A] transition-colors">New Arrivals</Link></li>
                <li><Link to="/best-sellers" className="hover:text-[#B6F33A] transition-colors">Best Sellers</Link></li>
                <li><Link to="/limited-edition" className="hover:text-[#B6F33A] transition-colors">Limited Edition</Link></li>
                <li><Link to="/compare" className="hover:text-[#B6F33A] transition-colors">Compare Objects</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-ui text-[11px] tracking-[0.2em] text-[#8A8984] uppercase">
                Editorial
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><Link to="/our-story" className="hover:text-[#B6F33A] transition-colors">Our Story</Link></li>
                <li><Link to="/philosophy" className="hover:text-[#B6F33A] transition-colors">Our Philosophy</Link></li>
                <li><Link to="/experience" className="hover:text-[#B6F33A] transition-colors">The Experience</Link></li>
                <li><Link to="/journal" className="hover:text-[#B6F33A] transition-colors">Journal / Blog</Link></li>
                <li><Link to="/search" className="hover:text-[#B6F33A] transition-colors">Search Archive</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-ui text-[11px] tracking-[0.2em] text-[#8A8984] uppercase">
                Demo Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><Link to="/cart" className="hover:text-[#B6F33A] transition-colors">Shopping Cart</Link></li>
                <li><Link to="/wishlist" className="hover:text-[#B6F33A] transition-colors">Wishlist</Link></li>
                <li><Link to="/checkout" className="hover:text-[#B6F33A] transition-colors">Demo Checkout</Link></li>
                <li><Link to="/track-order" className="hover:text-[#B6F33A] transition-colors">Track Order</Link></li>
                <li><Link to="/auth" className="hover:text-[#B6F33A] transition-colors">Optional Demo Login</Link></li>
                <li><Link to="/account" className="hover:text-[#B6F33A] transition-colors">Demo Account</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-ui text-[11px] tracking-[0.2em] text-[#8A8984] uppercase">
                Support & Legal
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><Link to="/contact" className="hover:text-[#B6F33A] transition-colors">Contact Us</Link></li>
                <li><Link to="/faq" className="hover:text-[#B6F33A] transition-colors">FAQ / Help</Link></li>
                <li><Link to="/privacy-policy" className="hover:text-[#B6F33A] transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-[#B6F33A] transition-colors">Terms & Conditions</Link></li>
                <li><Link to="/shipping-returns" className="hover:text-[#B6F33A] transition-colors">Shipping & Returns</Link></li>
                <li><Link to="/refund-policy" className="hover:text-[#B6F33A] transition-colors">Refund Policy</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Required Attribution Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-ui text-xs text-[#8A8984]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="text-[#F4F1E8]">USELESS™</span>
            <span>THE WORLD'S MOST USELESS COMPANY.</span>
            <span>Team Name: Shadow Company</span>
            <span>Team ID: TEAM-26-OO13</span>
          </div>
          <div className="text-[#B8B6AF]">
            © 2026 USELESS™. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}
