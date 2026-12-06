import React, { Suspense, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import type { Product } from '../../types'
import { getScrollProfile } from '../../data/productScrollProfiles'
import { formatINR } from '../../data/products'
import { DEFAULT_SCROLL_3D_STATE, type Scroll3DState } from '../three/scroll3DTypes'

const LazyProduct3DCanvas = React.lazy(() =>
  import('../three/Product3DCanvas').then((m) => ({ default: m.Product3DCanvas }))
)

gsap.registerPlugin(ScrollTrigger)

interface ProductScrollExperienceProps {
  product: Product
  onJumpToPurchase: () => void
}

export const ProductScrollExperience: React.FC<ProductScrollExperienceProps> = ({
  product,
  onJumpToPurchase
}) => {
  const shouldReduceMotion = useReducedMotion()
  const profile = getScrollProfile(product.slug)

  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const bgWordRef = useRef<HTMLDivElement | null>(null)
  const orbitRingRef = useRef<SVGSVGElement | null>(null)
  const beat0Ref = useRef<HTMLDivElement | null>(null)
  const beat1Ref = useRef<HTMLDivElement | null>(null)
  const beat2Ref = useRef<HTMLDivElement | null>(null)
  const progressBarRef = useRef<HTMLDivElement | null>(null)

  // Live 3D transform state mutated directly at 60fps by GSAP ScrollTrigger
  const scroll3DRef = useRef<Scroll3DState>({ ...DEFAULT_SCROLL_3D_STATE })

  useEffect(() => {
    scroll3DRef.current = {
      rotX: (profile.heroFrom.rotate * Math.PI) / 180,
      rotY: -0.45,
      rotZ: 0,
      posX: 0,
      posY: 0,
      posZ: 0,
      scale: profile.heroFrom.scale,
      cameraZ: 5.3,
      explode: 0
    }

    if (shouldReduceMotion || !wrapperRef.current || !stageRef.current) {
      return
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      // Desktop & Tablet (>= 768px): Pinned DRIP-style scroll-scrubbed 3D transformation
      mm.add('(min-width: 768px)', () => {
        const beatEls = [beat0Ref.current, beat1Ref.current, beat2Ref.current]
        gsap.set(beatEls, { opacity: 0, y: 36 })
        gsap.set(beat0Ref.current, { opacity: 1, y: 0 })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stageRef.current,
            start: 'top top',
            end: '+=2400',
            pin: true,
            scrub: 0.9,
            anticipatePin: 1
          }
        })

        if (progressBarRef.current) {
          tl.to(progressBarRef.current, { scaleX: 1, ease: 'none', duration: 3 }, 0)
        }
        if (orbitRingRef.current) {
          tl.to(
            orbitRingRef.current,
            { rotation: profile.parallaxRingRotate, ease: 'none', duration: 3 },
            0
          )
        }
        if (bgWordRef.current) {
          tl.to(bgWordRef.current, { xPercent: -14, ease: 'none', duration: 3 }, 0)
        }

        // Beat 1: Rotate in 3D, zoom camera closer, reveal silhouette + grooves
        tl.to(
          scroll3DRef.current,
          {
            rotY: Math.PI * 0.68,
            rotX: (profile.beat1.rotate * Math.PI) / 180 + 0.24,
            posX: profile.beat1.xPercent * 0.025,
            posY: profile.beat1.yPercent * 0.02,
            scale: profile.beat1.scale,
            cameraZ: 3.95,
            explode: 0.35,
            duration: 1,
            ease: 'power2.inOut'
          },
          0
        )
        tl.to(beat0Ref.current, { opacity: 0, y: -28, duration: 0.45 }, 0.55)

        // Beat 2: Macro close-up revealing textures, fur strands, crystal bevels & exploded sub-assemblies
        tl.to(beat1Ref.current, { opacity: 1, y: 0, duration: 0.45 }, 0.95)
        tl.to(
          scroll3DRef.current,
          {
            rotY: Math.PI * 1.48,
            rotX: (profile.beat2.rotate * Math.PI) / 180 - 0.14,
            posX: profile.beat2.xPercent * 0.025,
            posY: profile.beat2.yPercent * 0.02,
            scale: profile.beat2.scale,
            cameraZ: 3.18,
            explode: 1,
            duration: 1,
            ease: 'power2.inOut'
          },
          1
        )
        tl.to(beat1Ref.current, { opacity: 0, y: -28, duration: 0.45 }, 1.6)

        // Beat 3: Re-assemble & return smoothly to poised showroom angle for Purchase section
        tl.to(beat2Ref.current, { opacity: 1, y: 0, duration: 0.45 }, 1.95)
        tl.to(
          scroll3DRef.current,
          {
            rotY: Math.PI * 2 - 0.4,
            rotX: 0.14,
            posX: 0,
            posY: 0,
            scale: 1,
            cameraZ: 4.95,
            explode: 0,
            duration: 1,
            ease: 'power2.out'
          },
          2
        )
      })

      // Mobile (< 768px): Non-pinned smooth scroll-scrubbed 3D rotation & explosion
      mm.add('(max-width: 767px)', () => {
        gsap.to(scroll3DRef.current, {
          rotY: Math.PI * 1.6,
          explode: 0.65,
          cameraZ: 4.5,
          ease: 'none',
          scrollTrigger: {
            trigger: stageRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: 0.6
          }
        })
      })
    }, wrapperRef)

    return () => ctx.revert()
  }, [product.slug, profile, shouldReduceMotion])

  const isDarkStage = profile.theme === 'dark-to-cream'

  return (
    <div ref={wrapperRef}>
      {/* CINEMATIC INTRO HERO BAND */}
      <section className="relative pt-28 sm:pt-32 pb-12 px-4 sm:px-8 border-b border-[#171717]/15 overflow-hidden">
        <div className="mx-auto max-w-7xl flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 border border-[#171717]/20 bg-[#FAF8F2] px-3 py-1 font-ui text-[10px] tracking-[0.18em] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#B6F33A] border border-[#171717]" />
              <span>WEBGL 3D CAMPAIGN • {profile.motionName}</span>
            </div>
            <h1 className="mt-4 font-display text-5xl sm:text-7xl lg:text-[5.5rem] leading-[0.94] tracking-[-0.03em]">
              {product.name}
            </h1>
            <p className="mt-3 max-w-2xl font-display italic text-xl sm:text-2xl text-[#55544F]">
              {product.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <div className="text-left sm:text-right">
              <span className="block font-ui text-[10px] tracking-[0.16em] text-[#8A8984] uppercase">
                Fictional Price
              </span>
              <span className="font-ui text-2xl sm:text-3xl font-semibold tabular-nums">
                {formatINR(product.price)}
              </span>
            </div>
            <button
              type="button"
              onClick={onJumpToPurchase}
              className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3.5 font-ui text-xs tracking-[0.16em] text-[#F4F1E8] uppercase hover:bg-[#B6F33A] hover:text-[#171717] transition-colors cursor-pointer"
            >
              <span>Acquire Now</span>
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* DRIP-INSPIRED PINNED SCROLL-SCRUBBED REAL 3D SHOWROOM */}
      <section
        ref={stageRef}
        data-theme={isDarkStage ? 'dark' : 'light'}
        className={`relative overflow-hidden border-b ${
          isDarkStage
            ? 'bg-[#171717] text-[#F4F1E8] border-[#F4F1E8]/15'
            : 'bg-[#EAE5D7] text-[#171717] border-[#171717]/15'
        } md:min-h-screen flex flex-col justify-between py-12 md:pt-24 md:pb-12 px-4 sm:px-8`}
      >
        {/* Subtle Giant Background Typography Parallax */}
        <div
          ref={bgWordRef}
          aria-hidden="true"
          className={`pointer-events-none select-none absolute top-1/2 left-0 -translate-y-1/2 font-ui text-[8rem] sm:text-[13rem] lg:text-[18rem] font-bold tracking-tighter whitespace-nowrap ${
            isDarkStage ? 'text-[#F4F1E8]/[0.04]' : 'text-[#171717]/[0.05]'
          }`}
        >
          {profile.bgKeyword} • {product.uselessScore}% • {profile.bgKeyword}
        </div>

        {/* Top Scroll Progress Header */}
        <div className="relative z-10 mx-auto w-full max-w-7xl flex items-center justify-between gap-4">
          <span
            className={`font-ui text-[10px] tracking-[0.2em] uppercase ${
              isDarkStage ? 'text-[#B6F33A]' : 'text-[#55544F]'
            }`}
          >
            REAL-TIME 3D STUDY — {product.sku}
          </span>
          <div className="hidden md:flex items-center gap-3 w-48">
            <span className="font-ui text-[10px] tracking-[0.16em] uppercase opacity-70">
              SCROLL 3D
            </span>
            <div
              className={`h-[2px] flex-1 overflow-hidden ${
                isDarkStage ? 'bg-[#F4F1E8]/20' : 'bg-[#171717]/20'
              }`}
            >
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left scale-x-0 bg-[#B6F33A]"
              />
            </div>
          </div>
        </div>

        {/* Center Interactive Scrubbed 3D WebGL Canvas + Narrative Beats */}
        <div className="relative z-10 mx-auto my-auto w-full max-w-7xl py-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Narrative Beats */}
          <div className="md:col-span-5 relative min-h-[200px] md:min-h-[260px] flex items-center order-2 md:order-1">
            <div className="hidden md:block relative w-full h-64">
              <div ref={beat0Ref} className="absolute inset-0 flex flex-col justify-center">
                <span className="inline-block w-fit bg-[#B6F33A] px-2.5 py-1 font-ui text-[10px] font-semibold tracking-[0.18em] text-[#171717] uppercase">
                  {profile.beats[0].eyebrow}
                </span>
                <h2 className="mt-4 font-display text-4xl lg:text-5xl leading-tight">
                  {profile.beats[0].title}
                </h2>
                <p className="mt-3 text-base opacity-80 leading-relaxed max-w-md">
                  {profile.beats[0].detail}
                </p>
                <div className="mt-5 font-ui text-xl font-semibold text-[#B6F33A]">
                  {profile.beats[0].stat}
                </div>
              </div>

              <div ref={beat1Ref} className="absolute inset-0 flex flex-col justify-center">
                <span className="inline-block w-fit bg-[#B6F33A] px-2.5 py-1 font-ui text-[10px] font-semibold tracking-[0.18em] text-[#171717] uppercase">
                  {profile.beats[1].eyebrow}
                </span>
                <h2 className="mt-4 font-display text-4xl lg:text-5xl leading-tight">
                  {profile.beats[1].title}
                </h2>
                <p className="mt-3 text-base opacity-80 leading-relaxed max-w-md">
                  {profile.beats[1].detail}
                </p>
                <div className="mt-5 font-ui text-xl font-semibold text-[#B6F33A]">
                  {profile.beats[1].stat}
                </div>
              </div>

              <div ref={beat2Ref} className="absolute inset-0 flex flex-col justify-center">
                <span className="inline-block w-fit bg-[#B6F33A] px-2.5 py-1 font-ui text-[10px] font-semibold tracking-[0.18em] text-[#171717] uppercase">
                  {profile.beats[2].eyebrow}
                </span>
                <h2 className="mt-4 font-display text-4xl lg:text-5xl leading-tight">
                  {profile.beats[2].title}
                </h2>
                <p className="mt-3 text-base opacity-80 leading-relaxed max-w-md">
                  {profile.beats[2].detail}
                </p>
                <div className="mt-5 flex items-center gap-5">
                  <span className="font-ui text-xl font-semibold text-[#B6F33A]">
                    {profile.beats[2].stat}
                  </span>
                  <button
                    type="button"
                    onClick={onJumpToPurchase}
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-ui text-xs uppercase tracking-[0.14em] cursor-pointer ${
                      isDarkStage
                        ? 'bg-[#F4F1E8] text-[#171717] hover:bg-[#B6F33A]'
                        : 'bg-[#171717] text-[#F4F1E8] hover:bg-[#B6F33A] hover:text-[#171717]'
                    }`}
                  >
                    <span>Buy Nothing</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Clean Stacked Narrative */}
            <div className="md:hidden space-y-4 w-full">
              {profile.beats.map((b) => (
                <div
                  key={b.eyebrow}
                  className={`border p-4 ${
                    isDarkStage
                      ? 'border-[#F4F1E8]/20 bg-[#1F1F1F]'
                      : 'border-[#171717]/15 bg-[#FAF8F2]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-ui text-[10px] tracking-[0.16em] text-[#B6F33A] bg-[#171717] px-2 py-0.5 uppercase">
                      {b.eyebrow}
                    </span>
                    <span className="font-ui text-xs font-semibold">{b.stat}</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl">{b.title}</h2>
                  <p className="mt-1 text-sm opacity-80">{b.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Real Interactive 3D Model Canvas */}
          <div className="md:col-span-7 relative flex items-center justify-center order-1 md:order-2">
            <svg
              ref={orbitRingRef}
              viewBox="0 0 400 400"
              aria-hidden="true"
              className="pointer-events-none absolute h-72 w-72 sm:h-[420px] sm:w-[420px] opacity-25"
            >
              <circle
                cx="200"
                cy="200"
                r="186"
                fill="none"
                stroke="#B6F33A"
                strokeWidth="1.5"
                strokeDasharray="5 9"
              />
              <circle cx="200" cy="14" r="5" fill="#B6F33A" />
            </svg>

            <div className="relative z-10 w-full">
              <Suspense
                fallback={
                  <div className="flex h-[380px] sm:h-[480px] items-center justify-center font-ui text-xs tracking-[0.18em] uppercase opacity-70">
                    INITIALIZING 3D SHOWROOM...
                  </div>
                }
              >
                <LazyProduct3DCanvas
                  slug={product.slug}
                  productName={product.name}
                  motionSignature={product.motionSignature}
                  scrollStateRef={scroll3DRef}
                  dark={isDarkStage}
                  autoSpin={false}
                  className="h-[360px] sm:h-[470px] lg:h-[520px]"
                />
              </Suspense>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="relative z-10 mx-auto w-full max-w-7xl flex flex-wrap items-center justify-between gap-3 font-ui text-[10px] tracking-[0.18em] uppercase opacity-75">
          <span>SCROLL TO ROTATE &amp; EXPLODE 3D MODEL • DRAG ANYTIME</span>
          <button
            type="button"
            onClick={onJumpToPurchase}
            className="underline underline-offset-4 hover:text-[#B6F33A] cursor-pointer"
          >
            SKIP TO PURCHASE &amp; SPECIFICATIONS →
          </button>
        </div>
      </section>
    </div>
  )
}
