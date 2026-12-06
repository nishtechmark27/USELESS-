import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { products } from '../data/products'
import { ProductCard } from '../components/product/ProductCard'
import { KineticText } from '../components/animations/KineticText'

interface CuratedCatalogPageProps {
  mode: 'new-arrivals' | 'best-sellers' | 'limited-edition'
}

const CONFIG = {
  'new-arrivals': {
    eyebrow: 'FRESHLY RELEASED NOTHING',
    title: 'New Arrivals',
    description:
      'Our newest exercises in luxury non-performance. Recently added to the permanent fictional archive.',
    filter: (p: (typeof products)[number]) => Boolean(p.isNewArrival)
  },
  'best-sellers': {
    eyebrow: 'MOST ACQUIRED POINTLESSNESS',
    title: 'Best Sellers',
    description:
      'Objects repeatedly selected by discerning collectors who demand architectural poise with zero output.',
    filter: (p: (typeof products)[number]) => Boolean(p.isBestSeller)
  },
  'limited-edition': {
    eyebrow: 'SCARCITY APPLIED TO EMPTINESS',
    title: 'Limited Edition',
    description:
      'Small-batch fictional runs crafted with numbered serial certificates and exaggerated scarcity.',
    filter: (p: (typeof products)[number]) => Boolean(p.isLimitedEdition)
  }
}

export const CuratedCatalogPage: React.FC<CuratedCatalogPageProps> = ({ mode }) => {
  const cfg = CONFIG[mode]
  const items = products.filter(cfg.filter)

  return (
    <div className="pt-28 sm:pt-32 pb-24 px-4 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#171717]/15 pb-8">
          <div>
            <p className="font-ui text-[11px] tracking-[0.2em] text-[#8A8984] uppercase">
              {cfg.eyebrow}
            </p>
            <KineticText
              as="h1"
              text={cfg.title}
              className="mt-3 font-display text-4xl sm:text-6xl leading-none"
            />
            <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#55544F]">
              {cfg.description}
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 border border-[#171717] px-5 py-3 font-ui text-xs tracking-[0.16em] uppercase hover:bg-[#171717] hover:text-[#F4F1E8] transition-colors shrink-0"
          >
            <span>Shop All {products.length}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}
