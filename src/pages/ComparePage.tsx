import React, { Suspense } from 'react'
import { Link } from 'react-router-dom'
import { X, Plus, ArrowRight } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { formatINR, getProductBySlug, products } from '../data/products'
import { KineticText } from '../components/animations/KineticText'

const LazyCard3D = React.lazy(() =>
  import('../components/three/Product3DCanvas').then((m) => ({ default: m.Product3DCardCanvas }))
)

export const ComparePage: React.FC = () => {
  const { compareSlugs, toggleCompare, clearCompare, addToCart } = useStore()
  const comparedProducts = compareSlugs
    .map((s) => getProductBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))

  const availableToAdd = products.filter((p) => !compareSlugs.includes(p.slug))

  return (
    <div className="pt-28 sm:pt-32 pb-24 px-4 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#171717]/15 pb-8">
          <div>
            <p className="font-ui text-[11px] tracking-[0.2em] text-[#8A8984] uppercase">
              OBJECT BENCHMARKING — UP TO 4 ARTIFACTS
            </p>
            <KineticText
              as="h1"
              text="Compare Nothing"
              className="mt-3 font-display text-4xl sm:text-6xl leading-none"
            />
            <p className="mt-4 max-w-2xl text-base text-[#55544F]">
              Evaluate how thoroughly each fictional object refuses to solve your problems.
            </p>
          </div>
          {comparedProducts.length > 0 && (
            <button
              type="button"
              onClick={clearCompare}
              className="border border-[#171717]/30 px-4 py-2.5 font-ui text-xs tracking-[0.14em] uppercase hover:bg-[#171717] hover:text-[#F4F1E8] transition-colors cursor-pointer"
            >
              Clear Comparison
            </button>
          )}
        </div>

        {/* Quick add strip */}
        {comparedProducts.length < 4 && (
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="font-ui text-[11px] tracking-[0.14em] text-[#8A8984] uppercase mr-2">
              Add object to compare:
            </span>
            {availableToAdd.slice(0, 6).map((p) => (
              <button
                key={p.slug}
                type="button"
                onClick={() => toggleCompare(p.slug)}
                className="inline-flex items-center gap-1 border border-[#171717]/20 bg-[#FAF8F2] px-3 py-1.5 font-ui text-[11px] uppercase hover:bg-[#B6F33A] cursor-pointer"
              >
                <Plus className="h-3 w-3" />
                <span>{p.name}</span>
              </button>
            ))}
          </div>
        )}

        {comparedProducts.length === 0 ? (
          <div className="mt-12 border border-[#171717]/15 bg-[#FAF8F2] p-12 text-center">
            <h2 className="font-display text-3xl">No objects selected for comparison.</h2>
            <p className="mt-2 text-sm text-[#55544F]">
              Select up to 4 products above or from the catalog to compare Useless Scores side by side.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 bg-[#171717] px-6 py-3.5 font-ui text-xs tracking-[0.16em] text-[#F4F1E8] uppercase hover:bg-[#B6F33A] hover:text-[#171717]"
            >
              <span>Browse Catalog</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-10 overflow-x-auto border border-[#171717]/20 bg-[#FAF8F2]">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#171717]/15">
                  <th className="w-48 p-5 font-ui text-xs tracking-[0.16em] text-[#8A8984] uppercase align-top">
                    Attribute
                  </th>
                  {comparedProducts.map((p) => (
                    <th key={p.slug} className="p-5 border-l border-[#171717]/12 align-top">
                      <div className="flex items-start justify-between gap-2">
                        <Link to={`/product/${p.slug}`} className="font-display text-2xl hover:underline">
                          {p.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleCompare(p.slug)}
                          aria-label={`Remove ${p.name} from comparison`}
                          className="p-1 text-[#8A8984] hover:text-[#171717] cursor-pointer"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                      <Link to={`/product/${p.slug}`} className="mt-3 block aspect-[4/3] overflow-hidden bg-[#EAE5D7]">
                        <Suspense fallback={<div className="h-full w-full bg-[#EAE5D7]" />}>
                          <LazyCard3D
                            slug={p.slug}
                            productName={p.name}
                            motionSignature={p.motionSignature}
                            className="h-full w-full"
                          />
                        </Suspense>
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#171717]/12 text-sm">
                <tr>
                  <td className="p-5 font-ui text-xs tracking-[0.14em] text-[#8A8984] uppercase">
                    Fictional Price
                  </td>
                  {comparedProducts.map((p) => (
                    <td key={p.slug} className="p-5 border-l border-[#171717]/12 font-ui font-semibold tabular-nums">
                      {formatINR(p.price)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-5 font-ui text-xs tracking-[0.14em] text-[#8A8984] uppercase">
                    Useless Score
                  </td>
                  {comparedProducts.map((p) => (
                    <td key={p.slug} className="p-5 border-l border-[#171717]/12">
                      <span className="bg-[#B6F33A] px-2.5 py-1 font-ui text-xs font-semibold tabular-nums">
                        {p.uselessScore}% USELESS
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-5 font-ui text-xs tracking-[0.14em] text-[#8A8984] uppercase">
                    Category
                  </td>
                  {comparedProducts.map((p) => (
                    <td key={p.slug} className="p-5 border-l border-[#171717]/12">
                      {p.category}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-5 font-ui text-xs tracking-[0.14em] text-[#8A8984] uppercase">
                    Why It Exists
                  </td>
                  {comparedProducts.map((p) => (
                    <td key={p.slug} className="p-5 border-l border-[#171717]/12 text-[#55544F]">
                      {p.whyItExists}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-5 font-ui text-xs tracking-[0.14em] text-[#8A8984] uppercase">
                    Key Spec
                  </td>
                  {comparedProducts.map((p) => (
                    <td key={p.slug} className="p-5 border-l border-[#171717]/12">
                      <span className="font-medium">{p.specifications[0]?.label}:</span>{' '}
                      {p.specifications[0]?.value}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-5 font-ui text-xs tracking-[0.14em] text-[#8A8984] uppercase">
                    Action
                  </td>
                  {comparedProducts.map((p) => (
                    <td key={p.slug} className="p-5 border-l border-[#171717]/12">
                      <button
                        type="button"
                        onClick={(e) => addToCart(p, 1, e.currentTarget.getBoundingClientRect())}
                        className="w-full bg-[#171717] py-2.5 font-ui text-xs tracking-[0.14em] text-[#F4F1E8] uppercase hover:bg-[#B6F33A] hover:text-[#171717] transition-colors cursor-pointer"
                      >
                        Add to Bag
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
