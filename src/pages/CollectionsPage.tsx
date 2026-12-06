import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { collections } from '../data/collections'
import { products } from '../data/products'
import { KineticText } from '../components/animations/KineticText'
import { ProductCard } from '../components/product/ProductCard'

export const CollectionsPage: React.FC = () => {
  return (
    <div className="pt-28 sm:pt-32 pb-24 px-4 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="border-b border-[#171717]/15 pb-8">
          <p className="font-ui text-[11px] tracking-[0.2em] text-[#8A8984] uppercase">
            CURATED SERIES — {collections.length} VOLUMES • {products.length} 3D OBJECTS
          </p>
          <KineticText
            as="h1"
            text="Collections"
            className="mt-3 font-display text-4xl sm:text-6xl leading-none"
          />
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#55544F]">
            Each USELESS™ collection organizes non-utility into museum disciplines—from solid mineral inertia to pocket-sized vacancy.
          </p>
        </div>

        <div className="mt-14 space-y-20">
          {collections.map((col, idx) => {
            const colProducts = products.filter((p) => p.collectionId === col.id)
            return (
              <section key={col.id} className="border-b border-[#171717]/15 pb-16 last:border-b-0">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
                  <div className="lg:col-span-7">
                    <span className="inline-block bg-[#B6F33A] px-2.5 py-1 font-ui text-[10px] font-semibold tracking-[0.18em] uppercase">
                      {col.curatorNote}
                    </span>
                    <h2 className="mt-3 font-display text-3xl sm:text-5xl">
                      0{idx + 1}. {col.title}
                    </h2>
                    <p className="mt-3 text-base text-[#55544F] max-w-2xl">{col.description}</p>
                  </div>
                  <div className="lg:col-span-5 lg:text-right">
                    <Link
                      to={`/shop?category=${encodeURIComponent(col.category)}`}
                      className="inline-flex items-center gap-2 border border-[#171717] px-5 py-3 font-ui text-xs tracking-[0.16em] uppercase hover:bg-[#171717] hover:text-[#F4F1E8] transition-colors"
                    >
                      <span>Filter {col.title}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {colProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      </div>
    </div>
  )
}
