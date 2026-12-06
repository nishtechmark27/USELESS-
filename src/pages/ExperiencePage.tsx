import React, { Suspense, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { useReducedMotion } from 'framer-motion'
import { ArrowRight, RotateCw, ZapOff, Heart, Sparkles } from 'lucide-react'
import { products } from '../data/products'
import { KineticText } from '../components/animations/KineticText'
import { UselessMeter } from '../components/animations/UselessMeter'
import {
  IconMorphButton,
  ProductSlideButton,
  ArrowSlideButton,
  TextRevealButton,
  LoadingSuccessButton,
  CircularExpandButton,
  AnimatedOutlineButton
} from '../components/buttons/UselessButtons'

const Lazy3DCanvas = React.lazy(() =>
  import('../components/three/Product3DCanvas').then((m) => ({ default: m.Product3DCanvas }))
)

const STAGE_FEATURED_SLUGS = [
  'full-wet-tyre',
  'furry-wine-glass',
  'useless-scissors',
  'the-pitwall-wheel',
  'zero-lap-helmet',
  'luxury-air-box',
  'unnecessary-button',
  'crystal-anvil',
  'aero-spoiler-bookend',
  'inkless-fountain-pen'
]

export const ExperiencePage: React.FC = () => {
  const shouldReduceMotion = useReducedMotion()
  const stageProducts = products.filter((p) => STAGE_FEATURED_SLUGS.includes(p.slug))
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [clickCount, setClickCount] = useState(0)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const orbitRef = useRef<HTMLDivElement | null>(null)
  const [pulseKey, setPulseKey] = useState(0)

  const current = stageProducts[selectedIdx] || products[0]

  useEffect(() => {
    if (shouldReduceMotion || !orbitRef.current) return
    const ctx = gsap.context(() => {
      gsap.to('.orbit-ring', {
        rotation: 360,
        duration: 28,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%'
      })
    }, orbitRef)
    return () => ctx.revert()
  }, [shouldReduceMotion])

    const triggerActuator = () => {
      setClickCount((c) => c + 1)
      setPulseKey((k) => k + 1)
      if (!shouldReduceMotion && orbitRef.current) {
        const pulseEl = orbitRef.current.querySelector('.actuator-pulse')
        if (pulseEl) {
          gsap.fromTo(
            pulseEl,
            { scale: 0.72, opacity: 0.85 },
            { scale: 1.38, opacity: 0, duration: 0.65, ease: 'power2.out' }
          )
        }
      }
    }

    return (
      <div className="pt-28 sm:pt-32 bg-[#171717] text-[#F4F1E8]" data-theme="dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 pb-24">
          <div className="border-b border-[#F4F1E8]/15 pb-8">
            <p className="font-ui text-[11px] tracking-[0.22em] text-[#B6F33A] uppercase">
              EXPERIMENTAL MOTION LAB
            </p>
            <KineticText
              as="h1"
              text="The Experience"
              className="mt-3 font-display text-4xl sm:text-7xl leading-none"
            />
            <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#B8B6AF]">
              Move your cursor across the gallery pedestal, trigger our zero-consequence switch, and inspect the kinetic physics of pointless luxury.
            </p>
          </div>

          {/* Interactive 3D-Tilt Stage */}
          <div ref={orbitRef} className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div
                ref={stageRef}
                className="relative flex aspect-[4/3.6] items-center justify-center overflow-hidden border border-[#F4F1E8]/20 bg-[#0E0E0E] p-4 sm:p-6"
              >
                {/* Tactile Actuator Visual Shockwave Ring */}
                <div
                  key={pulseKey}
                  aria-hidden="true"
                  className="actuator-pulse pointer-events-none absolute inset-12 rounded-full border-2 border-[#B6F33A] opacity-0"
                />
                {/* Orbiting SVG Ring */}
                <svg
                  viewBox="0 0 400 400"
                  aria-hidden="true"
                  className="orbit-ring pointer-events-none absolute h-[86%] w-[86%] opacity-30"
                >
                  <circle
                    cx="200"
                    cy="200"
                    r="182"
                    fill="none"
                    stroke="#B6F33A"
                    strokeDasharray="6 10"
                    strokeWidth="1.5"
                  />
                  <circle cx="200" cy="18" r="5" fill="#B6F33A" />
                </svg>

                <div className="relative z-10 w-full">
                  <Suspense
                    fallback={
                      <div className="flex h-[360px] items-center justify-center font-ui text-xs tracking-[0.16em] text-[#B6F33A] uppercase">
                        LOADING 3D STAGE...
                      </div>
                    }
                  >
                    <Lazy3DCanvas
                      slug={current.slug}
                      productName={current.name}
                      motionSignature={current.motionSignature}
                      dark
                      autoSpin
                      showHud
                      className="h-[340px] sm:h-[420px]"
                    />
                  </Suspense>
                  <div className="mt-2 flex items-center justify-between border-t border-[#F4F1E8]/15 px-3 pt-2 font-ui text-xs">
                    <span>{current.name}</span>
                    <span className="text-[#B6F33A]">{current.uselessScore}% USELESS</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="font-ui text-[10px] tracking-[0.18em] text-[#B6F33A] uppercase">
                  SELECT ARTIFACT FOR STAGE
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {stageProducts.map((p, idx) => (
                    <button
                      key={p.slug}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      className={`border px-3 py-1.5 font-ui text-[11px] uppercase cursor-pointer transition-colors ${selectedIdx === idx
                          ? 'border-[#B6F33A] bg-[#B6F33A] text-[#171717] font-semibold'
                          : 'border-[#F4F1E8]/20 hover:border-[#B6F33A]'
                        }`}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>

              <UselessMeter score={current.uselessScore} dark />

              {/* Interactive Meaningless Switch */}
              <div className="border border-[#F4F1E8]/20 bg-[#1F1F1F] p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-ui text-[11px] tracking-[0.16em] text-[#B6F33A] uppercase">
                    <ZapOff className="h-4 w-4" />
                    <span>UNNECESSARY ACTUATOR</span>
                  </span>
                  <span className="font-ui text-xs tabular-nums text-[#B8B6AF]">
                    Clicks: {clickCount}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#B8B6AF]">
                  Every press triggers a smooth visual pulse and alters precisely zero real-world variables.
                </p>
                <button
                  type="button"
                  onClick={triggerActuator}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 bg-[#B6F33A] py-3.5 font-ui text-xs font-semibold tracking-[0.16em] text-[#171717] uppercase active:scale-95 transition-transform cursor-pointer"
                >
                  <RotateCw className="h-4 w-4" />
                  <span>TRIGGER NOTHING</span>
                </button>
              </div>

              <Link
                to={`/product/${current.slug}`}
                className="inline-flex items-center gap-2 border border-[#F4F1E8]/35 px-6 py-4 font-ui text-xs tracking-[0.16em] uppercase hover:border-[#B6F33A] hover:text-[#B6F33A]"
              >
                <span>Inspect {current.name} Campaign</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Interactive Button Choreography Gallery */}
          <div className="mt-20 border-t border-[#F4F1E8]/15 pt-14">
            <span className="font-ui text-[11px] tracking-[0.2em] text-[#B6F33A] uppercase">
              TACTILE COMPONENT SYSTEM
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl">Button Choreography Lab</h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#B8B6AF]">
              Test our bespoke pill-shaped interaction primitives: scanner morphing, sliding miniature objects, radial fills, and kinetic reveals.
            </p>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="border border-[#F4F1E8]/20 bg-[#F4F1E8] text-[#171717] p-6 space-y-4">
                <div className="font-ui text-[10px] tracking-[0.18em] text-[#8A8984] uppercase">
                  01 / ICON MORPH SCANNER
                </div>
                <IconMorphButton
                  label="VERIFY NOTHING"
                  successLabel="CERTIFIED!"
                  icon={<Sparkles className="h-4 w-4" />}
                  onAction={() => true}
                  className="w-full"
                />
              </div>

              <div className="border border-[#F4F1E8]/20 bg-[#F4F1E8] text-[#171717] p-6 space-y-4">
                <div className="font-ui text-[10px] tracking-[0.18em] text-[#8A8984] uppercase">
                  02 / PRODUCT-IN-BUTTON SLIDE
                </div>
                <ProductSlideButton
                  label="ORDER NOTHING"
                  successLabel="ON ITS WAY!"
                  productImage={current.image}
                  productName={current.name}
                  onAction={() => { }}
                  className="w-full"
                />
              </div>

              <div className="border border-[#F4F1E8]/20 bg-[#F4F1E8] text-[#171717] p-6 space-y-4">
                <div className="font-ui text-[10px] tracking-[0.18em] text-[#8A8984] uppercase">
                  03 / KINETIC ARROW & TEXT REVEAL
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link to="/shop">
                    <ArrowSlideButton>Slide Arrow</ArrowSlideButton>
                  </Link>
                  <TextRevealButton label="Hover Swap" hoverLabel="Zero Purpose" />
                </div>
              </div>

              <div className="border border-[#F4F1E8]/20 bg-[#F4F1E8] text-[#171717] p-6 space-y-4">
                <div className="font-ui text-[10px] tracking-[0.18em] text-[#8A8984] uppercase">
                  04 / LOADING TO SUCCESS
                </div>
                <LoadingSuccessButton
                  label="CALIBRATE VOID"
                  successLabel="VOID CALIBRATED"
                  onAction={() => true}
                  className="w-full"
                />
              </div>

              <div className="border border-[#F4F1E8]/20 bg-[#F4F1E8] text-[#171717] p-6 space-y-4">
                <div className="font-ui text-[10px] tracking-[0.18em] text-[#8A8984] uppercase">
                  05 / CIRCULAR EXPANDING FILL
                </div>
                <CircularExpandButton
                  label="Radial Acid Fill"
                  icon={<Heart className="h-4 w-4" />}
                />
              </div>

              <div className="border border-[#F4F1E8]/20 bg-[#F4F1E8] text-[#171717] p-6 space-y-4">
                <div className="font-ui text-[10px] tracking-[0.18em] text-[#8A8984] uppercase">
                  06 / ANIMATED OUTLINE SWEEP
                </div>
                <AnimatedOutlineButton className="w-full">
                  Sweep Outline →
                </AnimatedOutlineButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
