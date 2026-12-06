import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

export const Preloader: React.FC = () => {
  const shouldReduceMotion = useReducedMotion()
  const [done, setDone] = useState(() => {
    if (typeof window === 'undefined') return true
    return sessionStorage.getItem('useless_preloader_seen') === '1'
  })

  useEffect(() => {
    if (done) return
    const timer = window.setTimeout(
      () => {
        setDone(true)
        try {
          sessionStorage.setItem('useless_preloader_seen', '1')
        } catch {}
      },
      shouldReduceMotion ? 100 : 1050
    )
    return () => window.clearTimeout(timer)
  }, [done, shouldReduceMotion])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-between bg-[#0E0E0E] px-6 py-10 text-[#F4F1E8]"
        >
          <div className="flex w-full max-w-6xl items-center justify-between font-ui text-[11px] tracking-[0.2em] text-[#8A8984] uppercase">
            <span>ARCHIVE INITIALIZING</span>
            <button
              type="button"
              onClick={() => {
                setDone(true)
                try {
                  sessionStorage.setItem('useless_preloader_seen', '1')
                } catch {}
              }}
              className="underline hover:text-[#B6F33A] cursor-pointer"
            >
              SKIP →
            </button>
          </div>

          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-display text-5xl sm:text-7xl md:text-8xl tracking-tight"
            >
              USELESS<sup className="text-2xl sm:text-3xl text-[#B6F33A]">™</sup>
            </motion.div>
            <p className="mt-3 font-ui text-xs tracking-[0.24em] text-[#B6F33A] uppercase">
              BUY NOTHING. GET EVERYTHING.
            </p>
          </div>

          <div className="w-full max-w-xs">
            <div className="h-[2px] w-full bg-[#2A2A2A] overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
                className="h-full bg-[#B6F33A]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
