import React, { useEffect, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

interface UselessMeterProps {
  score: number
  label?: string
  dark?: boolean
  compact?: boolean
}

export const UselessMeter: React.FC<UselessMeterProps> = ({
  score,
  label = 'CERTIFIED USELESSNESS INDEX',
  dark = false,
  compact = false
}) => {
  const ref = React.useRef<HTMLDivElement | null>(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const shouldReduceMotion = useReducedMotion()
  const [animatedScore, setAnimatedScore] = useState(0)
  const displayScore = shouldReduceMotion ? score : animatedScore

  useEffect(() => {
    if (shouldReduceMotion || !inView) return
    let raf = 0
    const duration = 950
    const start = performance.now()

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setAnimatedScore(Math.round(eased * score))
      if (progress < 1) {
        raf = requestAnimationFrame(tick)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, score, shouldReduceMotion])

  const verdict =
    score >= 98
      ? 'TRANSCENDENTALLY POINTLESS'
      : score >= 94
        ? 'SUPREMELY UNNECESSARY'
        : 'ARCHITECTURALLY FUTILE'

  return (
    <div
      ref={ref}
      className={`border p-4 sm:p-5 ${
        dark
          ? 'border-[rgba(244,241,232,0.16)] bg-[#1D1D1D] text-[#F4F1E8]'
          : 'border-[rgba(23,23,23,0.16)] bg-[#FAF8F2] text-[#171717]'
      }`}
    >
      <div className="flex items-baseline justify-between gap-4">
        <span
          className={`font-ui text-[11px] tracking-[0.16em] uppercase ${
            dark ? 'text-[#B8B6AF]' : 'text-[#8A8984]'
          }`}
        >
          {label}
        </span>
        <span className="font-ui text-2xl sm:text-3xl font-semibold tabular-nums">
          {displayScore}%
        </span>
      </div>

      <div
        className={`mt-3 h-2.5 w-full overflow-hidden ${
          dark ? 'bg-[#2C2C2C]' : 'bg-[#E5E0D2]'
        }`}
        role="progressbar"
        aria-valuenow={score}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${label}: ${score}%`}
      >
        <motion.div
          className="h-full bg-[#B6F33A]"
          initial={{ width: shouldReduceMotion ? `${score}%` : '0%' }}
          animate={inView ? { width: `${score}%` } : undefined}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      {!compact && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-ui uppercase tracking-[0.12em] inline-flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-[#B6F33A] border border-[#171717]" />
            {verdict}
          </span>
          <span className={dark ? 'text-[#B8B6AF]' : 'text-[#8A8984]'}>
            Utility detected: {100 - score}%
          </span>
        </div>
      )}
    </div>
  )
}
