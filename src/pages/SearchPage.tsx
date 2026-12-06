import React, { useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import { products } from '../data/products'
import { ProductCard } from '../components/product/ProductCard'
import { KineticText } from '../components/animations/KineticText'

export const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const paramQ = searchParams.get('q') || ''
  const [query, setQuery] = useState(paramQ)
  const [prevParamQ, setPrevParamQ] = useState(paramQ)

  if (paramQ !== prevParamQ) {
    setPrevParamQ(paramQ)
    setQuery(paramQ)
  }

  const normalized = query.trim().toLowerCase()
  const results = normalized
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(normalized) ||
          p.subtitle.toLowerCase().includes(normalized) ||
          p.shortDescription.toLowerCase().includes(normalized) ||
          p.category.toLowerCase().includes(normalized) ||
          p.whyItExists.toLowerCase().includes(normalized)
      )
    : products

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      setSearchParams({ q: query.trim() })
    } else {
      setSearchParams({})
    }
  }

  return (
    <div className="pt-28 sm:pt-32 pb-24 px-4 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="border-b border-[#171717]/15 pb-8">
          <p className="font-ui text-[11px] tracking-[0.2em] text-[#8A8984] uppercase">
            ARCHIVE SEARCH
          </p>
          <KineticText
            as="h1"
            text="Search Results"
            className="mt-3 font-display text-4xl sm:text-6xl leading-none"
          />

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-3 max-w-2xl">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8A8984]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search bricks, air, invisible objects..."
                aria-label="Search archive"
                className="w-full border border-[#171717]/30 bg-[#FAF8F2] pl-10 pr-4 py-3.5 text-base"
              />
            </div>
            <button
              type="submit"
              className="bg-[#171717] px-7 py-3.5 font-ui text-xs tracking-[0.16em] text-[#F4F1E8] uppercase hover:bg-[#B6F33A] hover:text-[#171717] transition-colors cursor-pointer"
            >
              Search
            </button>
          </form>
        </div>

        <div className="mt-6 font-ui text-xs tracking-[0.16em] text-[#8A8984] uppercase">
          {normalized
            ? `${results.length} matches for "${query.trim()}"`
            : `Showing all ${results.length} objects`}
        </div>

        {results.length === 0 ? (
          <div className="mt-10 border border-[#171717]/15 bg-[#FAF8F2] p-12 text-center">
            <h2 className="font-display text-3xl">We couldn't find even that kind of nothing.</h2>
            <p className="mt-2 text-sm text-[#55544F]">
              Try searching for "Brick", "Water", "Air", "Cable", or "Button".
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-block bg-[#171717] px-6 py-3 font-ui text-xs tracking-[0.16em] text-[#F4F1E8] uppercase hover:bg-[#B6F33A] hover:text-[#171717]"
            >
              Browse All Objects →
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
