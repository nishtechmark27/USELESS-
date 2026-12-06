import React, { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, Search } from 'lucide-react'
import { ALL_PRODUCT_CATEGORIES, products } from '../data/products'
import type { ProductCategory } from '../types'
import { ProductCard } from '../components/product/ProductCard'
import { KineticText } from '../components/animations/KineticText'

const CATEGORIES: ('All' | ProductCategory)[] = ['All', ...ALL_PRODUCT_CATEGORIES]

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'useless-desc' | 'name-asc'

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialCat = (searchParams.get('category') as 'All' | ProductCategory) || 'All'
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>(
    CATEGORIES.includes(initialCat) ? initialCat : 'All'
  )
  const [sortBy, setSortBy] = useState<SortKey>('featured')
  const [query, setQuery] = useState('')

  const handleCategoryChange = (cat: 'All' | ProductCategory) => {
    setSelectedCategory(cat)
    if (cat === 'All') {
      searchParams.delete('category')
      setSearchParams(searchParams)
    } else {
      setSearchParams({ category: cat })
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = products.filter((p) => {
      const catMatch = selectedCategory === 'All' || p.category === selectedCategory
      const queryMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      return catMatch && queryMatch
    })

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price
      if (sortBy === 'price-desc') return b.price - a.price
      if (sortBy === 'useless-desc') return b.uselessScore - a.uselessScore
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name)
      return 0
    })
  }, [selectedCategory, sortBy, query])

  return (
    <div className="pt-28 sm:pt-32 pb-24 px-4 sm:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="border-b border-[#171717]/15 pb-8">
          <p className="font-ui text-[11px] tracking-[0.2em] text-[#8A8984] uppercase">
            COMPLETE ARCHIVE — {products.length} FICTIONAL 3D OBJECTS
          </p>
          <KineticText
            as="h1"
            text="Shop All Nothing"
            className="mt-3 font-display text-4xl sm:text-6xl leading-none"
          />
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#55544F]">
            Browse every pointless artifact in our fictional catalog. Filter by discipline, sort by futility, and add freely without logging in.
          </p>
        </div>

        {/* Filter & Sort Controls */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#171717]/15 pb-6">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`border px-3.5 py-2 font-ui text-[11px] tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'border-[#171717] bg-[#171717] text-[#B6F33A]'
                    : 'border-[#171717]/20 bg-[#FAF8F2] text-[#171717] hover:border-[#171717]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8A8984]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by keyword..."
                aria-label="Filter products by keyword"
                className="w-full sm:w-56 border border-[#171717]/25 bg-[#FAF8F2] pl-9 pr-3 py-2 text-sm text-[#171717]"
              />
            </div>

            <div className="flex items-center gap-2 border border-[#171717]/25 bg-[#FAF8F2] px-3 py-2">
              <SlidersHorizontal className="h-4 w-4 text-[#8A8984]" />
              <label htmlFor="shop-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="bg-transparent font-ui text-xs tracking-[0.12em] uppercase text-[#171717] focus:outline-none cursor-pointer"
              >
                <option value="featured">Sort: Curated</option>
                <option value="useless-desc">Most Useless First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A → Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Counter */}
        <div className="mt-5 font-ui text-xs tracking-[0.16em] text-[#8A8984] uppercase">
          Showing {filtered.length} of {products.length} fictional artifacts
        </div>

        {filtered.length === 0 ? (
          <div className="mt-12 border border-[#171717]/15 bg-[#FAF8F2] p-12 text-center">
            <h2 className="font-display text-3xl">Nothing matched your filter.</h2>
            <p className="mt-2 text-sm text-[#55544F]">
              Ironically, finding nothing here means you succeeded. Reset filters to view all 12 objects.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All')
                setQuery('')
                setSortBy('featured')
              }}
              className="mt-6 bg-[#171717] px-6 py-3 font-ui text-xs tracking-[0.16em] text-[#F4F1E8] uppercase hover:bg-[#B6F33A] hover:text-[#171717] cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
