import React, { Suspense, useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Plus, GitCompare, ArrowUpRight } from 'lucide-react'
import type { Product } from '../../types'
import { formatINR } from '../../data/products'
import { useStore } from '../../context/StoreContext'

const LazyCard3D = React.lazy(() =>
  import('../three/Product3DCanvas').then((m) => ({ default: m.Product3DCardCanvas }))
)

interface ProductCardProps {
  product: Product
  featured?: boolean
  dark?: boolean
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  featured = false,
  dark = false
}) => {
  const { addToCart, toggleWishlist, isWishlisted, toggleCompare, isCompared } = useStore()
  const [hovered, setHovered] = useState(false)
  const wishlisted = isWishlisted(product.slug)
  const compared = isCompared(product.slug)

  const handleQuickAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    const cardStage = (e.currentTarget.closest('article') as HTMLElement | null)?.querySelector(
      '[data-card-stage]'
    )
    addToCart(
      product,
      1,
      cardStage ? cardStage.getBoundingClientRect() : e.currentTarget.getBoundingClientRect()
    )
  }

  const handleWishlist = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    toggleWishlist(product.slug)
  }

  const handleCompare = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    toggleCompare(product.slug)
  }

  return (
    <article
      data-cursor="INSPECT"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative flex flex-col border transition-colors duration-300 ${
        dark
          ? 'border-[rgba(244,241,232,0.16)] bg-[#1B1B1B] text-[#F4F1E8] hover:border-[rgba(244,241,232,0.4)]'
          : 'border-[rgba(23,23,23,0.14)] bg-[#FAF8F2] text-[#171717] hover:border-[#171717]'
      }`}
    >
      <Link to={`/product/${product.slug}`} className="block overflow-hidden">
        <div
          data-card-stage
          className={`relative w-full overflow-hidden ${
            featured ? 'aspect-[4/4.2] sm:aspect-[16/11]' : 'aspect-[4/4.6]'
          } ${dark ? 'bg-[#121212]' : 'bg-[#EAE5D7]'}`}
        >
          <Suspense
            fallback={
              <div className="flex h-full w-full items-center justify-center font-ui text-[10px] tracking-[0.16em] uppercase opacity-60">
                LOADING 3D OBJECT...
              </div>
            }
          >
            <LazyCard3D
              slug={product.slug}
              productName={product.name}
              motionSignature={product.motionSignature}
              dark={dark}
              hovered={hovered}
              className="h-full w-full"
            />
          </Suspense>

          <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
            {product.badge ? (
              <span className="bg-[#171717] px-2.5 py-1 font-ui text-[10px] tracking-[0.16em] text-[#B6F33A] uppercase">
                {product.badge}
              </span>
            ) : (
              <span className="bg-[#F4F1E8]/90 px-2.5 py-1 font-ui text-[10px] tracking-[0.14em] text-[#171717] uppercase">
                {product.sku}
              </span>
            )}
            <span className="bg-[#F4F1E8]/90 px-2.5 py-1 font-ui text-[10px] font-medium tracking-[0.12em] text-[#171717] tabular-nums uppercase">
              {product.uselessScore}% USELESS
            </span>
          </div>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-center justify-between gap-3 font-ui text-[10px] tracking-[0.18em] uppercase text-[#8A8984]">
            <span>{product.category}</span>
            <span>DEMO OBJECT</span>
          </div>

          <Link to={`/product/${product.slug}`} className="mt-2 block group/title">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-display text-2xl sm:text-[1.75rem] leading-tight tracking-tight group-hover/title:underline underline-offset-4">
                {product.name}
              </h3>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 opacity-60 transition-transform group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5"
                aria-hidden="true"
              />
            </div>
          </Link>

          <p
            className={`mt-2 text-sm leading-relaxed line-clamp-2 ${
              dark ? 'text-[#B8B6AF]' : 'text-[#55544F]'
            }`}
          >
            {product.shortDescription}
          </p>
        </div>

        <div
          className={`mt-6 flex items-center justify-between gap-2 border-t pt-4 ${
            dark ? 'border-[rgba(244,241,232,0.14)]' : 'border-[rgba(23,23,23,0.12)]'
          }`}
        >
          <div>
            <span className="block font-ui text-[10px] tracking-[0.14em] text-[#8A8984] uppercase">
              Fictional Price
            </span>
            <span className="font-ui text-lg font-semibold tabular-nums">
              {formatINR(product.price)}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleWishlist}
              aria-label={
                wishlisted
                  ? `Remove ${product.name} from wishlist`
                  : `Add ${product.name} to wishlist`
              }
              aria-pressed={wishlisted}
              className={`flex h-9 w-9 items-center justify-center border transition-colors cursor-pointer ${
                wishlisted
                  ? 'border-[#171717] bg-[#B6F33A] text-[#171717]'
                  : dark
                    ? 'border-[rgba(244,241,232,0.2)] hover:border-[#B6F33A]'
                    : 'border-[rgba(23,23,23,0.2)] hover:border-[#171717]'
              }`}
            >
              <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
            </button>

            <button
              type="button"
              onClick={handleCompare}
              aria-label={
                compared
                  ? `Remove ${product.name} from comparison`
                  : `Add ${product.name} to comparison`
              }
              aria-pressed={compared}
              className={`flex h-9 w-9 items-center justify-center border transition-colors cursor-pointer ${
                compared
                  ? 'border-[#171717] bg-[#171717] text-[#B6F33A]'
                  : dark
                    ? 'border-[rgba(244,241,232,0.2)] hover:border-[#B6F33A]'
                    : 'border-[rgba(23,23,23,0.2)] hover:border-[#171717]'
              }`}
              title="Compare object"
            >
              <GitCompare className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={handleQuickAdd}
              className={`inline-flex h-9 items-center gap-1.5 px-3.5 font-ui text-[11px] font-medium tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                dark
                  ? 'bg-[#F4F1E8] text-[#171717] hover:bg-[#B6F33A]'
                  : 'bg-[#171717] text-[#F4F1E8] hover:bg-[#B6F33A] hover:text-[#171717]'
              }`}
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
