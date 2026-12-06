import React, { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

export const CustomCursor: React.FC = () => {
  const shouldReduceMotion = useReducedMotion()
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [label, setLabel] = useState<string | null>(null)
  const [visible, setVisible] = useState(false)
  const [isTouch] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(pointer: coarse)').matches : true
  )

  useEffect(() => {
    if (isTouch || shouldReduceMotion) return

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY })
      setVisible(true)
      const target = e.target as HTMLElement | null
      const cursorEl = target?.closest('[data-cursor]') as HTMLElement | null
      setLabel(cursorEl?.getAttribute('data-cursor') || null)
    }

    const onLeave = () => setVisible(false)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [isTouch, shouldReduceMotion])

  if (isTouch || shouldReduceMotion || !visible) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden lg:flex items-center justify-center transition-transform duration-100 ease-out"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`
      }}
    >
      {label ? (
        <div className="rounded-full bg-[#B6F33A] px-3.5 py-1.5 font-ui text-[10px] font-semibold tracking-[0.14em] text-[#171717] uppercase shadow-lg">
          {label}
        </div>
      ) : (
        <div className="h-5 w-5 rounded-full border border-[#171717]/45 bg-[#B6F33A]/20 backdrop-blur-[1px]" />
      )}
    </div>
  )
}
