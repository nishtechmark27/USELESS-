import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, Heart, ShoppingBag, Menu, X, ChevronDown, ArrowRight } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { collections } from '../../data/collections'

export const FloatingNavbar: React.FC = () => {
  const { cartCount, wishlist, cartTargetRef, setIsCartDrawerOpen } = useStore()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [collectionsOpen, setCollectionsOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const routeKey = `${location.pathname}${location.search}`
  const [prevRouteKey, setPrevRouteKey] = useState(routeKey)

  if (routeKey !== prevRouteKey) {
    setPrevRouteKey(routeKey)
    setMobileOpen(false)
    setCollectionsOpen(false)
    setSearchOpen(false)
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const q = searchTerm.trim()
    setSearchOpen(false)
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search')
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
        <nav
          aria-label="Primary Navigation"
          className={`pointer-events-auto mx-auto flex max-w-7xl items-center justify-between border transition-all duration-300 backdrop-blur-md ${
            scrolled
              ? 'border-[#171717]/20 bg-[#F4F1E8]/92 px-4 sm:px-6 py-2.5 shadow-[0_10px_35px_rgba(23,23,23,0.08)]'
              : 'border-[#171717]/15 bg-[#F4F1E8]/80 px-4 sm:px-7 py-3.5'
          }`}
        >
          {/* Left Logo */}
          <Link
            to="/"
            className="flex items-baseline gap-2 font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#171717]"
          >
            <span>
              USELESS<sup className="text-xs font-ui">™</sup>
            </span>
            <span className="hidden xl:inline-block font-ui text-[10px] tracking-[0.18em] text-[#8A8984] uppercase">
              BUY NOTHING
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-7 font-ui text-xs tracking-[0.14em] uppercase">
            <Link
              to="/shop"
              className={`hover:text-[#171717] transition-colors ${
                location.pathname === '/shop'
                  ? 'text-[#171717] underline decoration-[#B6F33A] decoration-2 underline-offset-8'
                  : 'text-[#55544F]'
              }`}
            >
              Shop
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setCollectionsOpen(true)}
              onMouseLeave={() => setCollectionsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setCollectionsOpen((prev) => !prev)}
                aria-expanded={collectionsOpen}
                className={`inline-flex items-center gap-1 hover:text-[#171717] transition-colors cursor-pointer uppercase ${
                  location.pathname === '/collections'
                    ? 'text-[#171717] underline decoration-[#B6F33A] decoration-2 underline-offset-8'
                    : 'text-[#55544F]'
                }`}
              >
                <span>Collections</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>

              <AnimatePresence>
                {collectionsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 top-full pt-3 w-72"
                  >
                    <div className="border border-[#171717] bg-[#F4F1E8] p-3 shadow-2xl">
                      <Link
                        to="/collections"
                        className="block border-b border-[#171717]/15 px-3 py-2 font-ui text-[11px] font-semibold tracking-[0.16em] text-[#171717] hover:bg-[#B6F33A]"
                      >
                        ALL 4 COLLECTIONS →
                      </Link>
                      <div className="mt-1 space-y-0.5">
                        {collections.map((col) => (
                          <Link
                            key={col.id}
                            to={`/shop?category=${encodeURIComponent(col.category)}`}
                            className="block px-3 py-2 text-xs text-[#171717] hover:bg-[#EAE5D7] transition-colors"
                          >
                            <div className="font-medium">{col.title}</div>
                            <div className="text-[11px] normal-case tracking-normal text-[#8A8984]">
                              {col.objectCount} useless objects
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/our-story"
              className={`hover:text-[#171717] transition-colors ${
                location.pathname === '/our-story'
                  ? 'text-[#171717] underline decoration-[#B6F33A] decoration-2 underline-offset-8'
                  : 'text-[#55544F]'
              }`}
            >
              Our Story
            </Link>

            <Link
              to="/journal"
              className={`hover:text-[#171717] transition-colors ${
                location.pathname === '/journal'
                  ? 'text-[#171717] underline decoration-[#B6F33A] decoration-2 underline-offset-8'
                  : 'text-[#55544F]'
              }`}
            >
              Journal
            </Link>

            <Link
              to="/experience"
              className={`hover:text-[#171717] transition-colors ${
                location.pathname === '/experience'
                  ? 'text-[#171717] underline decoration-[#B6F33A] decoration-2 underline-offset-8'
                  : 'text-[#55544F]'
              }`}
            >
              Experience
            </Link>
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open product search"
              className="flex h-9 w-9 items-center justify-center border border-transparent hover:border-[#171717]/20 hover:bg-[#EAE5D7]/60 transition-colors cursor-pointer"
            >
              <Search className="h-4 w-4 text-[#171717]" />
            </button>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlist.length} items)`}
              className="relative flex h-9 items-center gap-1.5 px-2.5 border border-transparent hover:border-[#171717]/20 hover:bg-[#EAE5D7]/60 transition-colors"
            >
              <Heart className="h-4 w-4 text-[#171717]" />
              <span className="font-ui text-[11px] font-medium tabular-nums">
                {wishlist.length}
              </span>
            </Link>

            <button
              ref={(el) => {
                cartTargetRef.current = el
              }}
              type="button"
              onClick={() => setIsCartDrawerOpen(true)}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className="relative flex h-9 items-center gap-2 bg-[#171717] px-3 sm:px-3.5 text-[#F4F1E8] hover:bg-[#B6F33A] hover:text-[#171717] transition-colors cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="font-ui text-xs font-semibold tabular-nums">{cartCount}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open mobile navigation menu"
              className="flex lg:hidden h-9 w-9 items-center justify-center border border-[#171717]/20 bg-[#FAF8F2] text-[#171717] cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </nav>
      </header>

      {/* Fullscreen Search Bar Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-start justify-center bg-[#171717]/75 backdrop-blur-sm px-4 pt-24 sm:pt-32"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl border border-[#171717] bg-[#F4F1E8] p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <span className="font-ui text-[11px] tracking-[0.2em] text-[#8A8984] uppercase">
                  SEARCH THE ARCHIVE
                </span>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="p-1 hover:bg-[#EAE5D7] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <form onSubmit={handleSearchSubmit} className="mt-4 flex flex-col sm:flex-row gap-3">
                <input
                  type="search"
                  autoFocus
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Try 'Brick', 'Air', 'Nothing', 'Alarm'..."
                  className="flex-1 border border-[#171717]/30 bg-[#FAF8F2] px-4 py-3 font-body text-base text-[#171717] placeholder:text-[#8A8984]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-[#171717] px-6 py-3 font-ui text-xs tracking-[0.16em] text-[#F4F1E8] uppercase hover:bg-[#B6F33A] hover:text-[#171717] transition-colors cursor-pointer"
                >
                  <span>Search</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
              <div className="mt-4 flex flex-wrap gap-2">
                {['Brick', 'Invisible Water', 'Air Box', 'Button', 'Nothing'].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false)
                      navigate(`/search?q=${encodeURIComponent(term)}`)
                    }}
                    className="border border-[#171717]/20 px-3 py-1 font-ui text-[11px] tracking-[0.12em] uppercase hover:bg-[#B6F33A] cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[80] flex flex-col justify-between overflow-y-auto bg-[#171717] px-6 py-8 text-[#F4F1E8]"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#F4F1E8]/15 pb-5">
                <Link to="/" className="font-display text-2xl">
                  USELESS<sup className="text-xs text-[#B6F33A]">™</sup>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close mobile menu"
                  className="flex h-10 w-10 items-center justify-center border border-[#F4F1E8]/25 text-[#F4F1E8] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-8 grid gap-4">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'Shop All', to: '/shop' },
                  { label: 'Collections', to: '/collections' },
                  { label: 'New Arrivals', to: '/new-arrivals' },
                  { label: 'Best Sellers', to: '/best-sellers' },
                  { label: 'Limited Edition', to: '/limited-edition' },
                  { label: 'Our Story', to: '/our-story' },
                  { label: 'Our Philosophy', to: '/philosophy' },
                  { label: 'The Experience', to: '/experience' },
                  { label: 'Journal', to: '/journal' },
                  { label: `Wishlist (${wishlist.length})`, to: '/wishlist' },
                  { label: 'Compare Objects', to: '/compare' },
                  { label: `Shopping Cart (${cartCount})`, to: '/cart' },
                  { label: 'Track Demo Order', to: '/track-order' },
                  { label: 'FAQ / Help', to: '/faq' },
                  { label: 'Contact Us', to: '/contact' }
                ].map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="flex items-center justify-between border-b border-[#F4F1E8]/10 pb-3 font-display text-2xl hover:text-[#B6F33A] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="h-4 w-4 text-[#B6F33A]" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#F4F1E8]/15 font-ui text-[11px] tracking-[0.16em] text-[#8A8984] uppercase">
              <div>Team Name: Shadow Company</div>
              <div className="mt-1 text-[#B6F33A]">Team ID: TEAM-26-OO13</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
