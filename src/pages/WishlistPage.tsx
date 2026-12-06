import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { getProductBySlug } from '../data/products'
import { ProductCard } from '../components/product/ProductCard'
import { KineticText } from '../components/animations/KineticText'

export const WishlistPage: React.FC = () => {
  const { wishlist, addToCart } = useStore()
  const items = wishlist
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  const handleMoveAllToBag = () => {
    items.forEach((p) => addToCart(p, 1))
  }

  return (
    <div className="pt-28 sm:pt-32 pb-24 px-4 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#171717]/15 pb-8">
          <div>
            <p className="font-ui text-[11px] tracking-[0.2em] text-[#8A8984] uppercase">
              SAVED WITHOUT LOGIN — LOCALSTORAGE PERSISTENCE
            </p>
            <KineticText
              as="h1"
              text="Your Wishlist"
              className="mt-3 font-display text-4xl sm:text-6xl leading-none"
            />
            <p className="mt-4 max-w-2xl text-base text-[#55544F]">
              {items.length} pointless {items.length === 1 ? 'object' : 'objects'} currently bookmarked for future contemplation.
            </p>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={handleMoveAllToBag}
              className="bg-[#171717] px-6 py-3.5 font-ui text-xs tracking-[0.16em] text-[#F4F1E8] uppercase hover:bg-[#B6F33A] hover:text-[#171717] transition-colors cursor-pointer"
            >
              Add All to Bag →
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="mt-12 border border-[#171717]/15 bg-[#FAF8F2] p-12 text-center">
            <h2 className="font-display text-3xl">Your wishlist is purely conceptual.</h2>
            <p className="mt-2 text-sm text-[#55544F]">
              Tap the heart icon on any object to save it here without creating an account.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 bg-[#171717] px-6 py-3.5 font-ui text-xs tracking-[0.16em] text-[#F4F1E8] uppercase hover:bg-[#B6F33A] hover:text-[#171717]"
            >
              <span>Discover Objects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
