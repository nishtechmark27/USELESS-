import React, { Suspense, useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  GitCompare,
  Heart,
  Maximize2,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  X
} from 'lucide-react'
import { formatINR, getProductBySlug, getRelatedProducts, products } from '../data/products'
import { useStore } from '../context/StoreContext'
import { UselessMeter } from '../components/animations/UselessMeter'
import { ProductSlideButton, CircularExpandButton } from '../components/buttons/UselessButtons'
import { ProductCard } from '../components/product/ProductCard'
import { ProductScrollExperience } from '../components/product/ProductScrollExperience'
import { KineticText } from '../components/animations/KineticText'

const LazyPurchase3DCanvas = React.lazy(() =>
  import('../components/three/Product3DCanvas').then((m) => ({ default: m.Product3DCanvas }))
)

const CAMERA_PRESETS: Array<{ id: string; label: string; coords: [number, number, number] }> = [
  { id: 'hero', label: 'Hero 3/4 Angle', coords: [0, 0.35, 5.2] },
  { id: 'overhead', label: 'Overhead Plan', coords: [0, 3.6, 2.5] },
  { id: 'profile', label: 'Side Elevation', coords: [4.2, 0.35, 2.2] },
  { id: 'macro', label: 'Macro Close-Up', coords: [1.3, -0.15, 3.1] }
]

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const product = slug ? getProductBySlug(slug) : undefined

  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
    toggleCompare,
    isCompared,
    recentlyViewed,
    markViewed
  } = useStore()

  const [activeAngleIdx, setActiveAngleIdx] = useState(0)
  const [shaderMode, setShaderMode] = useState<'studio' | 'blueprint'>('studio')
  const [quantity, setQuantity] = useState(1)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [openAccordion, setOpenAccordion] = useState<string>('specs')
  const [unnecessaryClicks, setUnnecessaryClicks] = useState(0)
  const [snoozeCount, setSnoozeCount] = useState(0)
  const [pitCallCount, setPitCallCount] = useState(0)
  const [rainTestCount, setRainTestCount] = useState(0)

  const mainImageRef = useRef<HTMLDivElement | null>(null)
  const purchaseSectionRef = useRef<HTMLElement | null>(null)

  const scrollToPurchase = () => {
    purchaseSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const [prevSlug, setPrevSlug] = useState(product?.slug)
  if (product?.slug !== prevSlug) {
    setPrevSlug(product?.slug)
    setActiveAngleIdx(0)
    setShaderMode('studio')
    setQuantity(1)
  }

  useEffect(() => {
    if (product) {
      markViewed(product.slug)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?.slug])

  if (!product) {
    return (
      <div className="pt-36 pb-28 px-4 sm:px-8 max-w-4xl mx-auto text-center">
        <p className="font-ui text-xs tracking-[0.2em] text-[#8A8984] uppercase">
          OBJECT NOT FOUND (404 OF NOTHING)
        </p>
        <h1 className="mt-4 font-display text-5xl">Even nothing wasn't here.</h1>
        <p className="mt-4 text-[#55544F]">
          The requested artifact does not exist in our fictional archive.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-flex items-center gap-2 bg-[#171717] px-6 py-4 font-ui text-xs tracking-[0.16em] text-[#F4F1E8] uppercase hover:bg-[#B6F33A] hover:text-[#171717]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Shop All</span>
        </Link>
      </div>
    )
  }

  const wishlisted = isWishlisted(product.slug)
  const compared = isCompared(product.slug)
  const activeCameraPreset = CAMERA_PRESETS[activeAngleIdx] || CAMERA_PRESETS[0]
  const related = getRelatedProducts(product)
  const recentlyViewedProducts = recentlyViewed
    .filter((s) => s !== product.slug)
    .map((s) => getProductBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 4)

  const handleAddToCart = () => {
    const rect = mainImageRef.current?.getBoundingClientRect()
    addToCart(product, quantity, rect)
  }

  const nextAngle = () => setActiveAngleIdx((prev) => (prev + 1) % CAMERA_PRESETS.length)
  const prevAngle = () =>
    setActiveAngleIdx((prev) => (prev - 1 + CAMERA_PRESETS.length) % CAMERA_PRESETS.length)

  const accordionSections = [
    {
      id: 'specs',
      title: 'Technical Specifications (Zero Function)',
      content: (
        <dl className="divide-y divide-[#171717]/12">
          {product.specifications.map((spec) => (
            <div key={spec.label} className="flex items-center justify-between gap-4 py-3 text-sm">
              <dt className="font-ui text-xs tracking-[0.12em] text-[#8A8984] uppercase">
                {spec.label}
              </dt>
              <dd className="font-medium text-right">{spec.value}</dd>
            </div>
          ))}
        </dl>
      )
    },
    {
      id: 'materials',
      title: 'Materials & Dimensions',
      content: (
        <ul className="space-y-2 text-sm text-[#4E4D48]">
          {product.materialsAndDimensions.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#171717]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )
    },
    {
      id: 'included',
      title: "What's Included in the Box",
      content: (
        <ul className="space-y-2 text-sm text-[#4E4D48]">
          {product.whatsIncluded.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#171717]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )
    },
    {
      id: 'care',
      title: 'Care Instructions & Existential Maintenance',
      content: (
        <ul className="space-y-2 text-sm text-[#4E4D48]">
          {product.careInstructions.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B6F33A] border border-[#171717]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )
    },
    {
      id: 'shipping',
      title: 'Shipping & Returns (Demo Policy)',
      content: (
        <div className="space-y-3 text-sm text-[#4E4D48]">
          <p>{product.shippingSummary}</p>
          <Link
            to="/shipping-returns"
            className="inline-block font-ui text-xs tracking-[0.14em] uppercase underline underline-offset-4"
          >
            Read Fictional Shipping & Returns Policy →
          </Link>
        </div>
      )
    }
  ]

  return (
    <div>
      {/* DRIP-INSPIRED SCROLL-DRIVEN CINEMATIC PRODUCT INTRO & PINNED STAGE */}
      <ProductScrollExperience product={product} onJumpToPurchase={scrollToPurchase} />

      {/* Breadcrumb bar */}
      <div className="border-b border-[#171717]/15 px-4 sm:px-8 py-3.5 bg-[#FAF8F2]">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-3 font-ui text-[11px] tracking-[0.16em] text-[#8A8984] uppercase">
          <div className="flex items-center gap-2">
            <Link to="/" className="hover:text-[#171717]">Home</Link>
            <span>/</span>
            <Link to="/shop" className="hover:text-[#171717]">Shop</Link>
            <span>/</span>
            <Link
              to={`/shop?category=${encodeURIComponent(product.category)}`}
              className="hover:text-[#171717]"
            >
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-[#171717]">{product.name}</span>
          </div>
          <span>SKU: {product.sku}</span>
        </div>
      </div>

      {/* HERO CAMPAIGN SPLIT & PURCHASE SECTION */}
      <section ref={purchaseSectionRef} className="mx-auto max-w-7xl px-4 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT: Primary Live 3D Showroom + Real-Time CAD Shader & Camera Presets */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex border border-[#171717]/25 bg-[#FAF8F2] p-1">
                <button
                  type="button"
                  onClick={() => setShaderMode('studio')}
                  className={`px-3.5 py-1.5 font-ui text-[11px] tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                    shaderMode === 'studio'
                      ? 'bg-[#171717] text-[#B6F33A]'
                      : 'text-[#55544F] hover:text-[#171717]'
                  }`}
                >
                  Studio 3D Render
                </button>
                <button
                  type="button"
                  onClick={() => setShaderMode('blueprint')}
                  className={`px-3.5 py-1.5 font-ui text-[11px] tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                    shaderMode === 'blueprint'
                      ? 'bg-[#171717] text-[#B6F33A]'
                      : 'text-[#55544F] hover:text-[#171717]'
                  }`}
                >
                  CAD Wireframe Mode
                </button>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Open full-screen 3D inspector"
                className="inline-flex items-center gap-2 border border-[#171717]/25 bg-[#FAF8F2] px-3 py-1.5 font-ui text-[10px] tracking-[0.14em] uppercase hover:bg-[#171717] hover:text-[#F4F1E8] transition-colors cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>Fullscreen 3D Stage</span>
              </button>
            </div>

            <div
              ref={mainImageRef as React.Ref<HTMLDivElement>}
              className="relative border border-[#171717]/20 bg-[#171717]"
            >
              <Suspense
                fallback={
                  <div className="flex h-[440px] sm:h-[520px] items-center justify-center font-ui text-xs tracking-[0.18em] text-[#F4F1E8] uppercase">
                    LOADING 3D ARTIFACT...
                  </div>
                }
              >
                <LazyPurchase3DCanvas
                  slug={product.slug}
                  productName={product.name}
                  motionSignature={product.motionSignature}
                  renderMode={shaderMode}
                  cameraPreset={activeCameraPreset.coords}
                  dark
                  autoSpin
                  className="h-[420px] sm:h-[540px]"
                />
              </Suspense>
            </div>

            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {CAMERA_PRESETS.map((preset, idx) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setActiveAngleIdx(idx)}
                  aria-label={`Set 3D camera: ${preset.label}`}
                  className={`border px-3 py-2.5 text-left transition-all cursor-pointer ${
                    idx === activeAngleIdx
                      ? 'border-[#171717] bg-[#171717] text-[#B6F33A]'
                      : 'border-[#171717]/20 bg-[#FAF8F2] text-[#171717] hover:border-[#171717]'
                  }`}
                >
                  <div className="font-ui text-[9px] tracking-[0.16em] opacity-70 uppercase">
                    CAM 0{idx + 1}
                  </div>
                  <div className="mt-0.5 font-ui text-[11px] font-medium tracking-[0.08em] uppercase">
                    {preset.label}
                  </div>
                </button>
              ))}
            </div>
            <p className="mt-2 font-ui text-[11px] text-[#8A8984]">
              Drag to orbit 360°, click Explode to separate Three.js sub-assemblies, or switch Camera Presets.
            </p>
          </div>

          {/* RIGHT: Campaign Information & Purchase Controls */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 border border-[#171717]/25 bg-[#FAF8F2] px-3 py-1 font-ui text-[10px] tracking-[0.16em] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#B6F33A] border border-[#171717]" />
              <span>{product.availabilityLabel}</span>
            </div>

            <KineticText
              as="h1"
              text={product.name}
              className="mt-4 font-display text-4xl sm:text-6xl leading-[0.96] tracking-tight"
            />
            <p className="mt-3 font-display italic text-xl text-[#55544F]">
              {product.subtitle}
            </p>

            <div className="mt-6 flex items-baseline justify-between border-y border-[#171717]/15 py-5">
              <div>
                <span className="block font-ui text-[10px] tracking-[0.16em] text-[#8A8984] uppercase">
                  Fictional Valuation
                </span>
                <span className="font-ui text-3xl sm:text-4xl font-semibold tabular-nums">
                  {formatINR(product.price)}
                </span>
              </div>
              <div className="text-right">
                <span className="block font-ui text-[10px] tracking-[0.16em] text-[#8A8984] uppercase">
                  Pointless Rating
                </span>
                <span className="font-ui text-sm font-medium">{product.pointlessRating}</span>
              </div>
            </div>

            <p className="mt-6 text-base leading-relaxed text-[#2F2E2A]">
              {product.detailedDescription}
            </p>

            {/* Special Interactive Micro-Experiment for Unnecessary Button / Silent Alarm */}
            {product.slug === 'unnecessary-button' && (
              <div className="mt-6 border border-[#171717] bg-[#171717] p-5 text-[#F4F1E8]">
                <div className="flex items-center justify-between">
                  <span className="font-ui text-[10px] tracking-[0.18em] text-[#B6F33A] uppercase">
                    LIVE TACTILE SIMULATOR
                  </span>
                  <span className="font-ui text-xs tabular-nums text-[#B8B6AF]">
                    {unnecessaryClicks} meaningless clicks
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setUnnecessaryClicks((c) => c + 1)}
                  className="mt-4 w-full rounded-full bg-[#B6F33A] py-3.5 font-ui text-xs font-semibold tracking-[0.18em] text-[#171717] uppercase active:scale-95 transition-transform cursor-pointer"
                >
                  PRESS FOR ABSOLUTELY NOTHING
                </button>
              </div>
            )}

            {product.slug === 'the-silent-alarm' && (
              <div className="mt-6 border border-[#171717] bg-[#171717] p-5 text-[#F4F1E8]">
                <div className="flex items-center justify-between">
                  <span className="font-ui text-[10px] tracking-[0.18em] text-[#B6F33A] uppercase">
                    LIVE SNOOZE DEMO
                  </span>
                  <span className="font-ui text-xs text-[#B8B6AF]">
                    Snoozed {snoozeCount} × into eternity
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSnoozeCount((c) => c + 1)}
                  className="mt-4 w-full border border-[#B6F33A] py-3 font-ui text-xs tracking-[0.16em] text-[#B6F33A] uppercase hover:bg-[#B6F33A] hover:text-[#171717] transition-colors cursor-pointer"
                >
                  DELAY NOTHING BY 9 MORE MINUTES
                </button>
              </div>
            )}

            {product.slug === 'the-pitwall-wheel' && (
              <div className="mt-6 border border-[#171717] bg-[#171717] p-5 text-[#F4F1E8]">
                <div className="flex items-center justify-between">
                  <span className="font-ui text-[10px] tracking-[0.18em] text-[#B6F33A] uppercase">
                    PITWALL TELEMETRY SIMULATOR
                  </span>
                  <span className="font-ui text-xs text-[#B8B6AF] tabular-nums">
                    Calls Issued: {pitCallCount}
                  </span>
                </div>
                <p className="mt-2 font-mono text-xs text-[#B6F33A]">
                  {pitCallCount === 0
                    ? 'STRAT: STANDING BY • GAP +0.000s'
                    : pitCallCount % 2 === 1
                      ? 'COMMAND: BOX FOR NOTHING • TIRES: IMAGINARY'
                      : 'COMMAND: STAY OUT ON HARD SILENCE • DRS CLOSED'}
                </p>
                <button
                  type="button"
                  onClick={() => setPitCallCount((c) => c + 1)}
                  className="mt-4 w-full border border-[#B6F33A] py-3 font-ui text-xs tracking-[0.16em] text-[#B6F33A] uppercase hover:bg-[#B6F33A] hover:text-[#171717] transition-colors cursor-pointer"
                >
                  ISSUE IMAGINARY RACE STRATEGY
                </button>
              </div>
            )}

            {product.slug === 'full-wet-tyre' && (
              <div className="mt-6 border border-[#1D6FE8] bg-[#0B1220] p-5 text-[#F4F1E8]">
                <div className="flex items-center justify-between">
                  <span className="font-ui text-[10px] tracking-[0.18em] text-[#4B97FF] uppercase">
                    PARQUET AQUAPLANE TEST
                  </span>
                  <span className="font-ui text-xs text-[#B8B6AF] tabular-nums">
                    Tests: {rainTestCount} • 0% Wear
                  </span>
                </div>
                <p className="mt-2 font-mono text-xs text-[#B6F33A]">
                  {rainTestCount === 0
                    ? 'SURFACE: DRY LIVING ROOM OAK • GRIP: N/A'
                    : `DISPERSED 0.00 LITERS/SEC ACROSS ${rainTestCount} CYCLES • STILL STATIONARY`}
                </p>
                <button
                  type="button"
                  onClick={() => setRainTestCount((c) => c + 1)}
                  className="mt-4 w-full bg-[#1D6FE8] py-3 font-ui text-xs font-semibold tracking-[0.16em] text-[#F4F1E8] uppercase hover:bg-[#B6F33A] hover:text-[#171717] transition-colors cursor-pointer"
                >
                  TEST MONSOON COMPOUND INDOORS
                </button>
              </div>
            )}

            {/* Quantity + Add to Cart + Wishlist + Compare */}
            <div className="mt-7 space-y-3">
              <div className="flex items-stretch gap-3">
                <div className="inline-flex items-center border border-[#171717] bg-[#FAF8F2]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-13 w-11 items-center justify-center hover:bg-[#EAE5D7] cursor-pointer"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center font-ui text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="flex h-13 w-11 items-center justify-center hover:bg-[#EAE5D7] cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <ProductSlideButton
                  label="ADD TO CART →"
                  successLabel="ABSOLUTELY USELESS!"
                  productImage={product.image}
                  productName={product.name}
                  onAction={() => handleAddToCart()}
                  className="flex-1"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <CircularExpandButton
                  label={wishlisted ? 'Wishlisted ✓' : 'Save Wishlist'}
                  icon={<Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />}
                  onClick={() => toggleWishlist(product.slug)}
                  className={`justify-center ${
                    wishlisted ? '!bg-[#B6F33A] !border-[#171717] font-semibold' : ''
                  }`}
                />

                <button
                  type="button"
                  onClick={() => toggleCompare(product.slug)}
                  aria-pressed={compared}
                  className={`flex items-center justify-center gap-2 rounded-full border py-3 font-ui text-xs tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                    compared
                      ? 'border-[#171717] bg-[#171717] text-[#B6F33A]'
                      : 'border-[#171717]/25 bg-[#FAF8F2] hover:border-[#171717]'
                  }`}
                >
                  <GitCompare className="h-4 w-4" />
                  <span>{compared ? 'In Compare' : 'Compare'}</span>
                </button>
              </div>

              {compared && (
                <Link
                  to="/compare"
                  className="block text-center font-ui text-[11px] tracking-[0.16em] uppercase underline underline-offset-4 pt-1"
                >
                  Open Side-by-Side Comparison →
                </Link>
              )}
            </div>

            {/* Useless Meter */}
            <div className="mt-7">
              <UselessMeter score={product.uselessScore} />
            </div>

            {/* Why It Exists Callout */}
            <div className="mt-6 border-l-2 border-[#B6F33A] bg-[#FAF8F2] p-5">
              <div className="font-ui text-[10px] tracking-[0.18em] text-[#8A8984] uppercase">
                WHY IT EXISTS
              </div>
              <p className="mt-2 font-display text-xl leading-snug">{product.whyItExists}</p>
            </div>

            {/* Expandable Product Information Accordions */}
            <div className="mt-8 border-t border-[#171717]/20">
              {accordionSections.map((section) => {
                const isOpen = openAccordion === section.id
                return (
                  <div key={section.id} className="border-b border-[#171717]/15">
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? '' : section.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between py-4 text-left font-ui text-xs tracking-[0.14em] uppercase cursor-pointer"
                    >
                      <span>{section.title}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5">{section.content}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE ORIGIN STORY & FICTIONAL CERTIFICATE OF USELESSNESS */}
      <section className="bg-[#171717] text-[#F4F1E8] py-20 sm:py-24 px-4 sm:px-8" data-theme="dark">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between border border-[#F4F1E8]/20 bg-[#1F1F1F] p-8 sm:p-10">
            <div>
              <span className="font-ui text-[11px] tracking-[0.2em] text-[#B6F33A] uppercase">
                ARCHIVE DOSSIER — ORIGIN STORY
              </span>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl leading-tight">
                How {product.name} came to be unnecessary.
              </h2>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#B8B6AF]">
                {product.originStory}
              </p>
            </div>
            <div className="mt-8 border-t border-[#F4F1E8]/15 pt-5 font-ui text-xs text-[#B6F33A] uppercase tracking-[0.14em]">
              CURATOR'S NOTE: {product.accentNote}
            </div>
          </div>

          {/* Fictional Certificate of Uselessness */}
          <div className="lg:col-span-6 border-2 border-[#B6F33A]/70 bg-[#F4F1E8] text-[#171717] p-8 sm:p-10 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4 border-b border-[#171717]/20 pb-5">
              <div>
                <div className="font-ui text-[10px] tracking-[0.22em] text-[#8A8984] uppercase">
                  OFFICIAL FICTIONAL DOCUMENT
                </div>
                <h3 className="mt-1 font-display text-3xl">
                  Certificate of Uselessness
                </h3>
              </div>
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#171717] bg-[#B6F33A]">
                <ShieldCheck className="h-6 w-6 text-[#171717]" />
              </div>
            </div>

            <div className="my-6 space-y-3 text-sm leading-relaxed">
              <p>
                This strictly decorative record certifies that{' '}
                <strong className="font-display text-base">{product.name}</strong> ({product.sku}) has passed all laboratory inspections for total non-utility, achieving a verified{' '}
                <strong>{product.uselessScore}% Useless Score</strong>.
              </p>
              <p className="text-[#55544F]">
                Issued purely for conceptual amusement by Shadow Company. Holds zero legal, financial, or practical authority anywhere on Earth.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#171717]/20 pt-5 font-ui text-xs uppercase tracking-[0.14em]">
              <div>
                <span className="block text-[10px] text-[#8A8984]">Serial Number</span>
                <span>{product.certificateSerial}</span>
              </div>
              <div className="text-right">
                <span className="block text-[10px] text-[#8A8984]">Authorized By</span>
                <span>USELESS™ ARCHIVE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED PRODUCTS */}
      <section className="py-20 px-4 sm:px-8 border-b border-[#171717]/15">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-ui text-[11px] tracking-[0.2em] text-[#8A8984] uppercase">
                YOU MAY ALSO POINTLESSLY ADMIRE
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl">Related Objects</h2>
            </div>
            <Link
              to="/shop"
              className="font-ui text-xs tracking-[0.16em] uppercase underline underline-offset-4"
            >
              Browse Full Archive →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>

      {/* RECENTLY VIEWED */}
      {recentlyViewedProducts.length > 0 && (
        <section className="py-16 px-4 sm:px-8 bg-[#EAE5D7]/55 border-b border-[#171717]/15">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-display text-2xl sm:text-3xl mb-8">Recently Viewed Nothing</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentlyViewedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FINAL HUMOROUS CTA */}
      <section className="py-20 px-4 sm:px-8 bg-[#B6F33A] text-[#171717] text-center">
        <div className="mx-auto max-w-2xl">
          <Sparkles className="mx-auto h-6 w-6" />
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">
            Still deciding whether you need {product.name}?
          </h2>
          <p className="mt-4 text-base text-[#171717]/80">
            Allow us to resolve your dilemma immediately: you do not. That is precisely the point.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={handleAddToCart}
              className="bg-[#171717] px-7 py-4 font-ui text-xs tracking-[0.16em] text-[#F4F1E8] uppercase hover:bg-[#F4F1E8] hover:text-[#171717] border border-[#171717] transition-colors cursor-pointer"
            >
              Add {product.name} Anyway →
            </button>
            <Link
              to={`/product/${products[(products.findIndex((p) => p.slug === product.slug) + 1) % products.length].slug}`}
              className="inline-flex items-center gap-2 border border-[#171717] px-6 py-4 font-ui text-xs tracking-[0.16em] uppercase hover:bg-[#171717] hover:text-[#F4F1E8] transition-colors"
            >
              <span>Next Useless Object</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0E0E0E]/95 p-4 sm:p-8 text-[#F4F1E8]"
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="flex items-center justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="font-ui text-xs tracking-[0.18em] uppercase">
                {product.name} — {activeCameraPreset.label} ({shaderMode.toUpperCase()})
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close 3D lightbox"
                className="flex h-10 w-10 items-center justify-center border border-[#F4F1E8]/25 hover:bg-[#B6F33A] hover:text-[#171717] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              className="relative mx-auto my-4 w-full max-w-5xl border border-[#F4F1E8]/15 bg-[#121212]"
              onClick={(e) => e.stopPropagation()}
            >
              <Suspense
                fallback={
                  <div className="flex h-[70vh] items-center justify-center font-ui text-xs tracking-[0.16em] uppercase">
                    INITIALIZING FULLSCREEN 3D STAGE...
                  </div>
                }
              >
                <LazyPurchase3DCanvas
                  slug={product.slug}
                  productName={product.name}
                  motionSignature={product.motionSignature}
                  renderMode={shaderMode}
                  cameraPreset={activeCameraPreset.coords}
                  dark
                  autoSpin
                  className="h-[68vh] sm:h-[74vh]"
                />
              </Suspense>
            </div>

            <div
              className="flex items-center justify-center gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={prevAngle}
                className="inline-flex items-center gap-1 border border-[#F4F1E8]/30 px-4 py-2 font-ui text-xs uppercase hover:bg-[#B6F33A] hover:text-[#171717] cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Prev Preset</span>
              </button>
              <span className="font-ui text-xs tabular-nums">
                {activeAngleIdx + 1} / {CAMERA_PRESETS.length}
              </span>
              <button
                type="button"
                onClick={nextAngle}
                className="inline-flex items-center gap-1 border border-[#F4F1E8]/30 px-4 py-2 font-ui text-xs uppercase hover:bg-[#B6F33A] hover:text-[#171717] cursor-pointer"
              >
                <span>Next Preset</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
