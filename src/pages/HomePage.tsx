import React, { Suspense, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Award, Sparkles, Check, Sliders, Mail } from 'lucide-react'
import { products, formatINR } from '../data/products'
import { collections } from '../data/collections'
import { articles } from '../data/articles'
import { useStore } from '../context/StoreContext'
import { KineticText } from '../components/animations/KineticText'
import { MagneticButton } from '../components/animations/MagneticButton'
import { IconMorphButton, ProductSlideButton, ArrowSlideButton } from '../components/buttons/UselessButtons'
import { MarqueeTicker } from '../components/common/MarqueeTicker'
import { SectionHeader } from '../components/common/SectionHeader'
import { ProductCard } from '../components/product/ProductCard'
import { UselessMeter } from '../components/animations/UselessMeter'

const LazyHero3D = React.lazy(() =>
  import('../components/three/Product3DCanvas').then((m) => ({ default: m.Product3DCanvas }))
)
const LazyCard3D = React.lazy(() =>
  import('../components/three/Product3DCanvas').then((m) => ({ default: m.Product3DCardCanvas }))
)

const POINTLESS_AWARDS = [
  {
    year: '2026',
    title: 'Grand Prix of Unnecessary Craft',
    body: 'Zurich Institute of Non-Functional Form',
    winner: 'Luxury Air Box'
  },
  {
    year: '2026',
    title: 'Zero Utility Gold Medal',
    body: 'Biennale of Existential Industrial Design',
    winner: 'Invisible Water'
  },
  {
    year: '2025',
    title: 'Best Object Doing Nothing in Public',
    body: 'Milan Conceptual Stationery Jury',
    winner: 'Premium Brick'
  },
  {
    year: '2025',
    title: 'Most Satisfyingly Pointless Actuation',
    body: 'Kyoto Tactile Silence Collective',
    winner: 'Unnecessary Button'
  }
]

const findOrFirst = (slug: string) => products.find((p) => p.slug === slug) || products[0]

const HERO_STAGES = [
  {
    product: findOrFirst('full-wet-tyre'),
    bgWord: 'MONSOON',
    stageTag: 'HERO OBJECT NO. 01'
  },
  {
    product: findOrFirst('furry-wine-glass'),
    bgWord: 'COUTURE',
    stageTag: 'HERO OBJECT NO. 02'
  },
  {
    product: findOrFirst('the-pitwall-wheel'),
    bgWord: 'STRATEGY',
    stageTag: 'HERO OBJECT NO. 03'
  },
  {
    product: findOrFirst('luxury-air-box'),
    bgWord: 'VACANCY',
    stageTag: 'HERO OBJECT NO. 04'
  }
]

const STORY_CHAPTERS = [
  {
    num: '01',
    bgWord: 'MONSOON',
    title: 'Parquet-Spec Formula Grip',
    metric: '85 L/S',
    metricLabel: 'IMAGINARY RAIN DISPERSAL',
    copy: 'Full Wet™ compound in Formula Wet Blue engineered specifically to remain bolted to oak flooring with zero racing car attached.',
    slug: 'full-wet-tyre'
  },
  {
    num: '02',
    bgWord: 'PRESENCE',
    title: 'Precision-Milled Nothing',
    metric: '0.05 MM',
    metricLabel: 'ANODIZED VOID TOLERANCE',
    copy: 'Smoked optical glass and CNC obsidian aluminum surrounding 1,000 cubic centimeters of unbothered studio air.',
    slug: 'luxury-air-box'
  },
  {
    num: '03',
    bgWord: 'WELDED',
    title: 'Zero-Aperture Tailoring',
    metric: '0.0°',
    metricLabel: 'PERMANENT BLADE ANGLE',
    copy: '24k gold couture loops housing crucible steel shears laser-welded shut so not even an impulse fringe gets cut.',
    slug: 'useless-scissors'
  }
]

export const HomePage: React.FC = () => {
  const shouldReduceMotion = useReducedMotion()
  const { addToCart, vipMember, joinVipNothingClub, newsletterSubscribed, subscribeNewsletter } =
    useStore()
  const [heroStageIdx, setHeroStageIdx] = useState(0)
  const [selectedMeterSlug, setSelectedMeterSlug] = useState(products[2].slug)
  const [emailInput, setEmailInput] = useState('')
  const [emailError, setEmailError] = useState('')

  const heroRef = React.useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  })
  const heroImgY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 70])
  const heroTitleY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : -32])

  const activeStage = HERO_STAGES[heroStageIdx]
  const featuredProducts = [products[0], products[1], products[7]]
  const monthObject = products[2]
  const bestSellers = products.filter((p) => p.isBestSeller || p.uselessScore >= 95).slice(0, 4)
  const meterProduct = products.find((p) => p.slug === selectedMeterSlug) || products[2]

  const nextHero = () => setHeroStageIdx((i) => (i + 1) % HERO_STAGES.length)
  const prevHero = () => setHeroStageIdx((i) => (i - 1 + HERO_STAGES.length) % HERO_STAGES.length)

  const submitNewsletter = () => {
    if (!emailInput.trim() || !emailInput.includes('@')) {
      setEmailError('Please enter a valid (or pleasantly fictional) email address.')
      return false
    }
    setEmailError('')
    window.setTimeout(() => {
      subscribeNewsletter()
      setEmailInput('')
    }, 1200)
    return true
  }

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault()
    submitNewsletter()
  }

  return (
    <div>
      {/* 1. HERO SECTION — Layered Oversized Behind-Object Type + Interactive Stage */}
      <section
        ref={heroRef}
        className="relative min-h-[96vh] pt-28 sm:pt-32 pb-16 px-4 sm:px-8 border-b border-[#171717]/15 overflow-hidden"
      >
        <div className="mx-auto max-w-7xl relative">
          {/* Top Editorial Metadata Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#171717]/15 pb-4 font-ui text-[11px] tracking-[0.2em] text-[#8A8984] uppercase">
            <span>ARCHIVE VOL. 2026 — SHADOW COMPANY</span>
            <span className="inline-flex items-center gap-2 text-[#171717]">
              <span className="h-2 w-2 rounded-full bg-[#B6F33A] border border-[#171717]" />
              BUY NOTHING. GET EVERYTHING.
            </span>
          </div>

          <div className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Oversized Hero Typography */}
            <motion.div style={{ y: heroTitleY }} className="lg:col-span-7 z-10">
              <div className="inline-flex items-center gap-2 border border-[#171717]/20 bg-[#FAF8F2] px-3 py-1.5 font-ui text-[11px] tracking-[0.18em] uppercase">
                <span>USELESS™</span>
                <span className="text-[#8A8984]">•</span>
                <span>ZERO PURPOSE CERTIFIED</span>
              </div>

              <h1 className="mt-5 font-display text-[clamp(2.75rem,7.2vw,6.4rem)] leading-[0.93] tracking-[-0.03em] text-[#171717]">
                <KineticText text="THE WORLD'S MOST USELESS COMPANY." mode="words" stagger={0.04} immediate />
              </h1>

              <p className="mt-6 max-w-xl text-lg sm:text-xl leading-relaxed text-[#4E4D48]">
                Extraordinary products. Zero purpose. Curated architectural artifacts crafted with obsessive precision to accomplish absolutely nothing.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link to="/shop">
                  <MagneticButton className="cursor-pointer">
                    <ArrowSlideButton>DISCOVER THE USELESS</ArrowSlideButton>
                  </MagneticButton>
                </Link>

                <Link
                  to={`/product/${monthObject.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#171717]/30 bg-[#FAF8F2] px-6 py-3.5 font-ui text-xs tracking-[0.16em] uppercase hover:border-[#171717] hover:bg-[#EAE5D7] transition-colors"
                >
                  <span>Inspect Flagship Cube</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#171717]/15 pt-6 max-w-lg">
                <div>
                  <div className="font-display text-2xl sm:text-3xl">0%</div>
                  <div className="font-ui text-[10px] tracking-[0.16em] text-[#8A8984] uppercase mt-1">
                    Practical Utility
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-3xl">{products.length}</div>
                  <div className="font-ui text-[10px] tracking-[0.16em] text-[#8A8984] uppercase mt-1">
                    3D Artifacts
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-3xl">100%</div>
                  <div className="font-ui text-[10px] tracking-[0.16em] text-[#8A8984] uppercase mt-1">
                    Pure Presence
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating Interactive Hero Product Stage with Oversized Behind-Object Keyword */}
            <motion.div
              style={{ y: heroImgY }}
              className="lg:col-span-5 relative flex flex-col items-center"
            >
              {/* Giant editorial word layered cleanly behind floating frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-8 left-1/2 -translate-x-1/2 font-ui text-[5.5rem] sm:text-[7.2rem] font-bold tracking-tighter text-[#171717]/[0.07] whitespace-nowrap z-0"
              >
                {activeStage.bgWord}
              </div>

              <div className="relative z-10 w-full max-w-md border border-[#171717]/20 bg-[#EAE5D7] overflow-hidden shadow-[0_30px_70px_rgba(23,23,23,0.12)]">
                <div className="aspect-[4/4.4] w-full">
                  <Suspense
                    fallback={
                      <div className="flex h-full w-full items-center justify-center font-ui text-xs tracking-[0.16em] uppercase opacity-70">
                        INITIALIZING 3D STAGE...
                      </div>
                    }
                  >
                    <LazyHero3D
                      slug={activeStage.product.slug}
                      productName={activeStage.product.name}
                      motionSignature={activeStage.product.motionSignature}
                      dark={false}
                      autoSpin
                      showHud
                      className="h-full w-full"
                    />
                  </Suspense>
                </div>

                <div className="flex items-center justify-between border-t border-[#171717]/15 bg-[#FAF8F2] px-5 py-4">
                  <div>
                    <div className="font-ui text-[10px] tracking-[0.18em] text-[#8A8984] uppercase">
                      {activeStage.stageTag}
                    </div>
                    <Link
                      to={`/product/${activeStage.product.slug}`}
                      className="font-display text-xl hover:underline"
                    >
                      {activeStage.product.name}
                    </Link>
                  </div>
                  <div className="text-right">
                    <div className="font-ui text-sm font-semibold tabular-nums">
                      {formatINR(activeStage.product.price)}
                    </div>
                    <div className="font-ui text-[10px] tracking-[0.14em] text-[#171717] bg-[#B6F33A] px-2 py-0.5 mt-0.5">
                      {activeStage.product.uselessScore}% USELESS
                    </div>
                  </div>
                </div>

                {/* Prev / Next Hero Stage Switcher */}
                <div className="flex items-center justify-between border-t border-[#171717]/12 bg-[#F4F1E8] px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    {HERO_STAGES.map((s, idx) => (
                      <button
                        key={s.product.slug}
                        type="button"
                        onClick={() => setHeroStageIdx(idx)}
                        aria-label={`Show ${s.product.name} in hero stage`}
                        className={`h-2 transition-all cursor-pointer ${
                          heroStageIdx === idx ? 'w-7 bg-[#171717]' : 'w-2 bg-[#171717]/25'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={prevHero}
                      aria-label="Previous hero object"
                      className="flex h-7 w-7 items-center justify-center border border-[#171717]/25 hover:bg-[#B6F33A] cursor-pointer"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={nextHero}
                      aria-label="Next hero object"
                      className="flex h-7 w-7 items-center justify-center border border-[#171717]/25 hover:bg-[#B6F33A] cursor-pointer"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Floating Seal Badge */}
              <div
                aria-hidden="true"
                className="hidden sm:flex absolute -top-6 -right-4 z-20 h-24 w-24 items-center justify-center rounded-full border border-[#171717] bg-[#B6F33A] text-center shadow-lg animate-spin-slow"
              >
                <span className="font-ui text-[9px] font-semibold tracking-[0.14em] text-[#171717] uppercase leading-tight px-2">
                  ZERO • PURPOSE • AWARD
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. KINETIC MARQUEE */}
      <MarqueeTicker />

      {/* 3. FEATURED PRODUCTS (Asymmetrical Editorial Layout) */}
      <section className="py-20 sm:py-28 px-4 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="01 / CURATED HIGHLIGHTS"
            title="Objects Without Ambition"
            description="Three foundational pieces from our permanent archive—designed to sit quietly in sunlit rooms while refusing to be useful."
            rightSlot={
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 border border-[#171717] px-5 py-3 font-ui text-xs tracking-[0.16em] uppercase hover:bg-[#171717] hover:text-[#F4F1E8] transition-colors"
              >
                <span>View All 30 Objects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
            <div className="lg:col-span-7">
              <ProductCard product={featuredProducts[0]} featured />
            </div>
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 sm:gap-8">
              <ProductCard product={featuredProducts[1]} />
              <ProductCard product={featuredProducts[2]} />
            </div>
          </div>
        </div>
      </section>

      {/* 3B. EDITORIAL PRODUCT STORYTELLING CHAPTERS (Scroll-Reveal Behind-Type Composition) */}
      <section className="border-t border-[#171717]/15 bg-[#0E0E0E] text-[#F4F1E8] py-20 sm:py-28 px-4 sm:px-8 overflow-hidden" data-theme="dark">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            dark
            eyebrow="EDITORIAL STORYTELLING — ANATOMY OF NOTHING"
            title="Three Movements in Futility"
            description="Layered studio compositions pairing monumental display typography with floating physical stillness."
          />

          <div className="mt-14 space-y-20">
            {STORY_CHAPTERS.map((chap, idx) => (
              <motion.div
                key={chap.num}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 28 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-[#F4F1E8]/12 pb-16 last:border-b-0 last:pb-0"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none select-none hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-ui text-[7.5rem] lg:text-[10rem] font-bold tracking-tighter text-[#F4F1E8]/[0.04] whitespace-nowrap"
                >
                  {chap.bgWord}
                </div>

                <div className={`lg:col-span-6 relative z-10 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="overflow-hidden border border-[#F4F1E8]/20 bg-[#171717] aspect-[16/11]">
                    <Suspense fallback={<div className="h-full w-full bg-[#121212]" />}>
                      <LazyCard3D
                        slug={chap.slug}
                        productName={chap.title}
                        dark
                        className="h-full w-full"
                      />
                    </Suspense>
                  </div>
                </div>

                <div className={`lg:col-span-6 relative z-10 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <span className="font-ui text-xs tracking-[0.2em] text-[#B6F33A] uppercase">
                    CHAPTER {chap.num} — {chap.bgWord}
                  </span>
                  <h3 className="mt-3 font-display text-3xl sm:text-5xl leading-tight">
                    {chap.title}
                  </h3>
                  <p className="mt-4 text-base text-[#B8B6AF] leading-relaxed max-w-lg">
                    {chap.copy}
                  </p>
                  <div className="mt-6 flex items-baseline gap-4 border-l-2 border-[#B6F33A] pl-4">
                    <span className="font-ui text-3xl sm:text-4xl font-semibold text-[#B6F33A] tabular-nums">
                      {chap.metric}
                    </span>
                    <span className="font-ui text-[11px] tracking-[0.16em] text-[#8A8984] uppercase">
                      {chap.metricLabel}
                    </span>
                  </div>
                  <Link
                    to={`/product/${chap.slug}`}
                    className="mt-7 inline-flex items-center gap-2 border border-[#F4F1E8]/35 px-5 py-3 font-ui text-xs tracking-[0.16em] uppercase hover:border-[#B6F33A] hover:text-[#B6F33A] transition-colors"
                  >
                    <span>Inspect Artifact</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SHOP BY COLLECTION */}
      <section className="py-20 sm:py-24 px-4 sm:px-8 border-y border-[#171717]/15 bg-[#EAE5D7]/60">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="02 / DEPARTMENTS OF NOTHING"
            title="Shop by Collection"
            description="Four rigorous disciplines of non-utility—each curated around a distinct absence of purpose."
            rightSlot={
              <Link
                to="/collections"
                className="inline-flex items-center gap-2 font-ui text-xs tracking-[0.16em] uppercase underline underline-offset-4 hover:text-[#55544F]"
              >
                <span>Explore Collections Page</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.map((col, index) => {
              const previewProd = products.find((p) => p.slug === col.featuredProductSlug)
              return (
                <Link
                  key={col.id}
                  to={`/shop?category=${encodeURIComponent(col.category)}`}
                  data-cursor="OPEN"
                  className="group flex flex-col justify-between border border-[#171717]/15 bg-[#FAF8F2] p-5 hover:border-[#171717] transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between font-ui text-[10px] tracking-[0.18em] text-[#8A8984] uppercase">
                      <span>0{index + 1}</span>
                      <span>{col.objectCount} OBJECTS</span>
                    </div>
                    {previewProd && (
                      <div className="mt-4 aspect-[4/3] overflow-hidden bg-[#EAE5D7]">
                        <Suspense fallback={<div className="h-full w-full bg-[#EAE5D7]" />}>
                          <LazyCard3D
                            slug={previewProd.slug}
                            productName={previewProd.name}
                            motionSignature={previewProd.motionSignature}
                            className="h-full w-full"
                          />
                        </Suspense>
                      </div>
                    )}
                    <h3 className="mt-5 font-display text-2xl leading-tight group-hover:underline underline-offset-4">
                      {col.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#55544F] leading-relaxed">{col.tagline}</p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#171717]/12 pt-3 font-ui text-[11px] tracking-[0.14em] uppercase">
                    <span>Enter Department</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* 5. USELESS OF THE MONTH (Dark Cinematic Room) */}
      <section className="bg-[#171717] text-[#F4F1E8] py-24 sm:py-32 px-4 sm:px-8 paper-grain-dark" data-theme="dark">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="relative border border-[#F4F1E8]/20 bg-[#0E0E0E] p-3 sm:p-5">
              <div className="aspect-square overflow-hidden">
                <Suspense
                  fallback={
                    <div className="flex h-full w-full items-center justify-center font-ui text-xs tracking-[0.16em] text-[#B6F33A] uppercase">
                      LOADING 3D OBJECT...
                    </div>
                  }
                >
                  <LazyHero3D
                    slug={monthObject.slug}
                    productName={monthObject.name}
                    motionSignature={monthObject.motionSignature}
                    dark
                    autoSpin
                    showHud
                    viewportGated
                    className="h-full w-full"
                  />
                </Suspense>
              </div>
              <div className="mt-4 flex items-center justify-between font-ui text-[11px] tracking-[0.16em] text-[#B8B6AF] uppercase">
                <span>EDITION OF 250 FICTIONAL UNITS</span>
                <span className="text-[#B6F33A]">100% USELESSNESS</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="inline-block bg-[#B6F33A] px-3 py-1 font-ui text-[11px] font-semibold tracking-[0.18em] text-[#171717] uppercase">
              USELESS OF THE MONTH — DEC 2026
            </span>
            <h2 className="mt-5 font-display text-4xl sm:text-6xl leading-[0.98] tracking-tight">
              {monthObject.name}
            </h2>
            <p className="mt-3 font-ui text-2xl text-[#B6F33A] tabular-nums">
              {formatINR(monthObject.price)}
            </p>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#B8B6AF]">
              {monthObject.detailedDescription}
            </p>

            <div className="mt-8">
              <UselessMeter score={monthObject.uselessScore} dark />
            </div>

            <div className="mt-8 flex flex-wrap gap-4 items-center">
              <Link
                to={`/product/${monthObject.slug}`}
                className="inline-flex items-center gap-3 rounded-full bg-[#B6F33A] px-7 py-4 font-ui text-xs font-semibold tracking-[0.16em] text-[#171717] uppercase hover:bg-[#C8FA5E] transition-colors"
              >
                <span>Open Editorial Campaign</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <ProductSlideButton
                label="Add Air to Bag →"
                successLabel="ON ITS WAY!"
                productImage={monthObject.image}
                productName={monthObject.name}
                onAction={(rect) => addToCart(monthObject, 1, rect)}
                className="border-[#F4F1E8]/35"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. BEST SELLERS */}
      <section className="py-20 sm:py-28 px-4 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="03 / HIGHEST FUTILITY"
            title="Best Sellers"
            description="Our most enthusiastically acquired pieces of non-functionality across fictional collector desks."
            rightSlot={
              <Link
                to="/best-sellers"
                className="inline-flex items-center gap-2 border border-[#171717] px-5 py-3 font-ui text-xs tracking-[0.16em] uppercase hover:bg-[#171717] hover:text-[#F4F1E8] transition-colors"
              >
                <span>View Best Sellers</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. BRAND PHILOSOPHY & EDITORIAL STORYTELLING */}
      <section className="border-y border-[#171717]/15 bg-[#FAF8F2] py-20 sm:py-28 px-4 sm:px-8">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <p className="font-ui text-[11px] tracking-[0.2em] text-[#8A8984] uppercase">
              04 / BRAND PHILOSOPHY
            </p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl leading-[1.02]">
              When utility disappears, intention remains.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#55544F]">
              Every product you own asks something of you. USELESS™ exists to reverse the transaction: buy nothing, owe nothing, optimize nothing.
            </p>
            <Link
              to="/philosophy"
              className="mt-7 inline-flex items-center gap-2 bg-[#171717] px-6 py-3.5 font-ui text-xs tracking-[0.16em] text-[#F4F1E8] uppercase hover:bg-[#B6F33A] hover:text-[#171717] transition-colors"
            >
              <span>Read Full Manifesto</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                num: '01',
                title: 'Zero Firmware Updates',
                text: 'Our bricks, jars, and basalt orbs run on timeless physics. No security patches, no subscriptions, no dark patterns.'
              },
              {
                num: '02',
                title: 'Museum-Grade Absurdity',
                text: 'We pair architectural walnut, optical borosilicate, and CNC-milled titanium with concepts that yield zero productivity.'
              },
              {
                num: '03',
                title: 'Radical Transparency',
                text: 'Literally—both our Invisible Water and Invisible Umbrella conceal nothing because there is nothing to conceal.'
              },
              {
                num: '04',
                title: 'Fictional by Principle',
                text: 'Every item, price, and certificate on USELESS™ is a pure frontend art exhibition designed by Shadow Company.'
              }
            ].map((pillar) => (
              <div key={pillar.num} className="border border-[#171717]/15 bg-[#F4F1E8] p-6 sm:p-7">
                <span className="inline-block bg-[#B6F33A] px-2.5 py-1 font-ui text-[11px] font-semibold tracking-[0.16em]">
                  PILLAR {pillar.num}
                </span>
                <h3 className="mt-5 font-display text-2xl">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#55544F]">{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. POINTLESS AWARDS & HOW NOTHING WORKS (Industrial Storytelling) */}
      <section className="py-20 sm:py-24 px-4 sm:px-8 border-b border-[#171717]/15">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="05 / INDUSTRIAL FUTILITY FLOW"
            title="How Nothing Works"
            description="Three rigorous stages transforming raw architectural materials into dignified non-performance."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01 / CONTEMPLATE',
                title: 'Select Pointlessness',
                text: 'Browse our 30 fictional objects without creating an account. Inspect Useless Scores, specs, and gallery angles.'
              },
              {
                step: '02 / SIMULATE',
                title: 'Acquire Nothing',
                text: 'Add objects to your bag, watch them glide into your cart, and run our zero-charge Demo Checkout anytime.'
              },
              {
                step: '03 / UNWIND',
                title: 'Enjoy Zero Updates',
                text: 'Receive a fictional Certificate of Uselessness and zero emails, zero subscriptions, and zero productivity pressure.'
              }
            ].map((item) => (
              <div
                key={item.step}
                className="border border-[#171717]/15 bg-[#FAF8F2] p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block bg-[#171717] px-2.5 py-1 font-ui text-[10px] tracking-[0.18em] text-[#B6F33A] uppercase">
                    {item.step}
                  </span>
                  <h3 className="mt-5 font-display text-3xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#55544F]">{item.text}</p>
                </div>
                <div className="mt-6 h-[2px] w-full bg-[#171717]/15">
                  <div className="h-full w-1/3 bg-[#B6F33A]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 px-4 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="05B / CRITICAL RECOGNITION"
            title="Pointless Awards"
            description="Fictional honours bestowed upon objects that refused to perform."
          />

          <div className="mt-10 divide-y divide-[#171717]/15 border-b border-[#171717]/15">
            {POINTLESS_AWARDS.map((award) => (
              <div
                key={award.title}
                className="grid grid-cols-1 sm:grid-cols-12 items-center gap-3 py-5 hover:bg-[#FAF8F2] px-2 transition-colors"
              >
                <div className="sm:col-span-2 font-ui text-xs tracking-[0.16em] text-[#8A8984] flex items-center gap-2">
                  <Award className="h-4 w-4 text-[#171717]" />
                  <span>{award.year}</span>
                </div>
                <div className="sm:col-span-4 font-display text-xl sm:text-2xl">{award.title}</div>
                <div className="sm:col-span-4 text-sm text-[#55544F]">{award.body}</div>
                <div className="sm:col-span-2 sm:text-right font-ui text-xs uppercase tracking-[0.12em]">
                  <span className="bg-[#EAE5D7] px-2.5 py-1">{award.winner}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9 & 10. INTERACTIVE USELESS METER + VIP NOTHING CLUB */}
      <section className="bg-[#171717] text-[#F4F1E8] py-20 sm:py-28 px-4 sm:px-8" data-theme="dark">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Interactive Useless Meter */}
          <div className="lg:col-span-7 border border-[#F4F1E8]/20 bg-[#1F1F1F] p-6 sm:p-10">
            <div className="flex items-center gap-2 font-ui text-[11px] tracking-[0.2em] text-[#B6F33A] uppercase">
              <Sliders className="h-4 w-4" />
              <span>06 / LIVE USELESS METER</span>
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl">
              Compare Certified Futility
            </h2>
            <p className="mt-2 text-sm text-[#B8B6AF]">
              Select any object below to inspect its laboratory-calibrated non-utility score.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {products.slice(0, 6).map((prod) => (
                <button
                  key={prod.slug}
                  type="button"
                  onClick={() => setSelectedMeterSlug(prod.slug)}
                  className={`border px-3 py-1.5 font-ui text-[11px] tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                    selectedMeterSlug === prod.slug
                      ? 'border-[#B6F33A] bg-[#B6F33A] text-[#171717] font-semibold'
                      : 'border-[#F4F1E8]/20 text-[#F4F1E8] hover:border-[#B6F33A]'
                  }`}
                >
                  {prod.name}
                </button>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-4 aspect-square overflow-hidden bg-[#121212]">
                <Suspense fallback={<div className="h-full w-full bg-[#121212]" />}>
                  <LazyCard3D
                    slug={meterProduct.slug}
                    productName={meterProduct.name}
                    motionSignature={meterProduct.motionSignature}
                    dark
                    className="h-full w-full"
                  />
                </Suspense>
              </div>
              <div className="sm:col-span-8 space-y-4">
                <div>
                  <h3 className="font-display text-2xl">{meterProduct.name}</h3>
                  <p className="mt-1 text-sm text-[#B8B6AF]">{meterProduct.whyItExists}</p>
                </div>
                <UselessMeter score={meterProduct.uselessScore} dark />
                <Link
                  to={`/product/${meterProduct.slug}`}
                  className="inline-flex items-center gap-2 font-ui text-xs tracking-[0.16em] text-[#B6F33A] uppercase hover:underline"
                >
                  <span>Inspect {meterProduct.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* VIP Nothing Club */}
          <div className="lg:col-span-5 flex flex-col justify-between border border-[#B6F33A]/40 bg-[#0E0E0E] p-6 sm:p-10">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#B6F33A] px-3 py-1 font-ui text-[10px] font-semibold tracking-[0.18em] text-[#171717] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                <span>07 / VIP NOTHING CLUB</span>
              </div>
              <h2 className="mt-5 font-display text-3xl sm:text-4xl">
                Pay zero fees. Receive zero perks.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#B8B6AF]">
                The world's most exclusive loyalty tier with no points, no member discounts, and no mandatory login. Click below to claim instant fictional founding status in your browser.
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-[#F4F1E8]">
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B6F33A]" />
                  <span>0% cashback on all imaginary purchases</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B6F33A]" />
                  <span>Priority access to products that do nothing</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B6F33A]" />
                  <span>Zero emails unless you actively ask for them</span>
                </li>
              </ul>
            </div>

            <div className="mt-8">
              {vipMember ? (
                <div className="border border-[#B6F33A] bg-[#B6F33A]/10 p-4 font-ui text-xs tracking-[0.14em] text-[#B6F33A] uppercase flex items-center gap-2">
                  <Check className="h-4 w-4" />
                  <span>FOUNDING NOBODY STATUS ACTIVE (DEMO)</span>
                </div>
              ) : (
                <IconMorphButton
                  label="CLAIM VIP NOTHING STATUS →"
                  successLabel="FOUNDING NOBODY!"
                  variant="lime"
                  icon={<Sparkles className="h-4 w-4" />}
                  onAction={() => {
                    window.setTimeout(() => joinVipNothingClub(), 1250)
                    return true
                  }}
                  className="w-full"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 11. JOURNAL HIGHLIGHTS */}
      <section className="py-20 sm:py-28 px-4 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="08 / THE JOURNAL OF NON-UTILITY"
            title="Journal Highlights"
            description="Essays on spatial quietude, unbuilt software, and the elegance of unfinished ideas."
            rightSlot={
              <Link
                to="/journal"
                className="inline-flex items-center gap-2 border border-[#171717] px-5 py-3 font-ui text-xs tracking-[0.16em] uppercase hover:bg-[#171717] hover:text-[#F4F1E8] transition-colors"
              >
                <span>Read All Issues</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {articles.map((article) => (
              <Link
                key={article.id}
                to="/journal"
                className="group flex flex-col border border-[#171717]/15 bg-[#FAF8F2] hover:border-[#171717] transition-colors"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#EAE5D7]">
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="font-ui text-[10px] tracking-[0.18em] text-[#8A8984] uppercase">
                      {article.issue}
                    </div>
                    <h3 className="mt-3 font-display text-2xl leading-snug group-hover:underline underline-offset-4">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#55544F] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#171717]/12 pt-3 font-ui text-[11px] tracking-[0.14em] uppercase">
                    <span>{article.readTime}</span>
                    <span>Read Essay →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 12. NEWSLETTER & FINAL CTA */}
      <section className="border-t border-[#171717]/15 bg-[#B6F33A] text-[#171717] py-20 sm:py-24 px-4 sm:px-8">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="font-ui text-[11px] tracking-[0.2em] uppercase">
              09 / DISPATCHES OF ABSOLUTE NOTHING
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-6xl leading-[0.98] tracking-tight">
              BUY NOTHING.<br />GET EVERYTHING.
            </h2>
            <p className="mt-4 max-w-xl text-base sm:text-lg text-[#171717]/80">
              Subscribe to our fictional quarterly letter—or go straight to the catalog and inspect thirty pointless masterpieces.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-3 bg-[#171717] px-7 py-4 font-ui text-xs tracking-[0.18em] text-[#F4F1E8] uppercase hover:bg-[#FAF8F2] hover:text-[#171717] transition-colors"
              >
                <span>DISCOVER THE USELESS →</span>
              </Link>
              <Link
                to="/experience"
                className="inline-flex items-center gap-2 border border-[#171717] px-6 py-4 font-ui text-xs tracking-[0.16em] uppercase hover:bg-[#171717] hover:text-[#F4F1E8] transition-colors"
              >
                <span>Enter Motion Lab</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 border border-[#171717] bg-[#F4F1E8] p-6 sm:p-8">
            <h3 className="font-display text-2xl">The Blank Newsletter</h3>
            <p className="mt-2 text-sm text-[#55544F]">
              Demo subscription stored only in your browser. We send zero real emails.
            </p>
            {newsletterSubscribed ? (
              <div className="mt-6 border border-[#171717] bg-[#B6F33A] p-4 font-ui text-xs tracking-[0.14em] uppercase flex items-center gap-2">
                <Check className="h-4 w-4" />
                <span>SUBSCRIBED TO NOTHING. THANK YOU.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="mt-5 space-y-3" noValidate>
                <label htmlFor="home-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="home-newsletter-email"
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="you@domain.demo"
                  className="w-full border border-[#171717]/30 bg-[#FAF8F2] px-4 py-3 text-sm text-[#171717] placeholder:text-[#8A8984]"
                />
                {emailError && (
                  <p role="alert" className="font-ui text-xs text-red-700">
                    {emailError}
                  </p>
                )}
                <IconMorphButton
                  type="button"
                  label="RECEIVE NOTHING →"
                  successLabel="SUBSCRIBED!"
                  icon={<Mail className="h-4 w-4" />}
                  onAction={submitNewsletter}
                  className="w-full"
                />
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
