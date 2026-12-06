import React, { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check, Loader2 } from 'lucide-react'

export type ButtonAnimState = 'idle' | 'hover' | 'pressed' | 'loading' | 'success' | 'error'

/* -------------------------------------------------------------------------- */
/* A. ICON TRANSFORMATION BUTTON (Video A: Pill -> Circle Scanner -> Pill)    */
/* -------------------------------------------------------------------------- */

interface IconMorphButtonProps {
  label: string
  successLabel?: string
  icon?: React.ReactNode
  onAction: () => boolean | void | Promise<boolean | void>
  className?: string
  variant?: 'dark' | 'lime'
  staySuccess?: boolean
  type?: 'button' | 'submit'
  disabled?: boolean
}

export const IconMorphButton: React.FC<IconMorphButtonProps> = ({
  label,
  successLabel = 'COMPLETE',
  icon,
  onAction,
  className = '',
  variant = 'dark',
  staySuccess = false,
  type = 'button',
  disabled = false
}) => {
  const shouldReduceMotion = useReducedMotion()
  const [phase, setPhase] = useState<ButtonAnimState>('idle')

  const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    if (type !== 'submit') e.preventDefault()
    if (phase === 'loading' || disabled) return

    const result = await onAction()
    if (result === false) {
      setPhase('error')
      window.setTimeout(() => setPhase('idle'), 650)
      return
    }

    if (shouldReduceMotion) {
      setPhase('success')
      if (!staySuccess) {
        window.setTimeout(() => setPhase('idle'), 1600)
      }
      return
    }

    setPhase('loading')
    window.setTimeout(() => {
      setPhase('success')
      if (!staySuccess) {
        window.setTimeout(() => setPhase('idle'), 1800)
      }
    }, 1150)
  }

  const isCircle = phase === 'loading' && !shouldReduceMotion
  const baseColors =
    phase === 'success'
      ? 'bg-[#B6F33A] text-[#171717] border-[#171717]'
      : phase === 'error'
        ? 'bg-red-700 text-[#F4F1E8] border-red-700'
        : variant === 'lime'
          ? 'bg-[#B6F33A] text-[#171717] border-[#171717] hover:bg-[#C8FA5E]'
          : 'bg-[#171717] text-[#F4F1E8] border-[#171717] hover:bg-[#262626]'

  return (
    <div className={`inline-flex justify-center ${className}`}>
      <motion.button
        type={type}
        disabled={disabled || phase === 'loading'}
        onClick={handleClick}
        aria-live="polite"
        aria-busy={phase === 'loading'}
        animate={{
          width: isCircle ? 54 : '100%',
          borderRadius: 9999,
          x: phase === 'error' ? [0, -6, 6, -4, 4, 0] : 0
        }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        className={`relative flex h-[54px] min-w-[54px] items-center justify-center overflow-hidden border px-7 font-ui text-xs font-semibold tracking-[0.16em] uppercase shadow-[0_10px_28px_rgba(23,23,23,0.14)] transition-colors cursor-pointer disabled:cursor-wait ${baseColors}`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {phase === 'loading' ? (
            <motion.div
              key="scanner"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.25 }}
              className="relative flex h-8 w-8 items-center justify-center"
              aria-label="Processing"
            >
              {/* Animated bracketed smiley / scanner SVG inspired by Reference Video A */}
              <svg viewBox="0 0 36 36" className="h-7 w-7 text-[#B6F33A]" fill="none">
                <path
                  d="M6 12V7.5C6 6.67 6.67 6 7.5 6H12M24 6H28.5C29.33 6 30 6.67 30 7.5V12M30 24V28.5C30 29.33 29.33 30 28.5 30H24M12 30H7.5C6.67 30 6 29.33 6 28.5V24"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <circle cx="13.5" cy="15" r="1.3" fill="currentColor" />
                <circle cx="22.5" cy="15" r="1.3" fill="currentColor" />
                <path
                  d="M13 21C14.5 23 21.5 23 23 21"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <motion.span
                aria-hidden="true"
                initial={{ y: -11 }}
                animate={{ y: 11 }}
                transition={{ repeat: Infinity, repeatType: 'reverse', duration: 0.52, ease: 'easeInOut' }}
                className="absolute left-1 right-1 h-[2px] bg-[#B6F33A] shadow-[0_0_8px_#B6F33A]"
              />
            </motion.div>
          ) : phase === 'success' ? (
            <motion.span
              key="success"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
              className="inline-flex items-center gap-2 whitespace-nowrap"
            >
              <Check className="h-4 w-4 stroke-[2.5]" />
              <span>{successLabel}</span>
            </motion.span>
          ) : (
            <motion.span
              key="idle"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="inline-flex items-center gap-2.5 whitespace-nowrap"
            >
              {icon && <span className="shrink-0">{icon}</span>}
              <span>{label}</span>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* B. PRODUCT-IN-BUTTON ANIMATION (Video B: Label -> Inner Track + Product)   */
/* -------------------------------------------------------------------------- */

interface ProductSlideButtonProps {
  label: string
  successLabel?: string
  productImage: string
  productName: string
  onAction: (rect: DOMRect) => void
  className?: string
  size?: 'md' | 'lg'
}

export const ProductSlideButton: React.FC<ProductSlideButtonProps> = ({
  label,
  successLabel = 'ABSOLUTELY USELESS!',
  productImage: _unusedImage,
  productName,
  onAction,
  className = '',
  size = 'lg'
}) => {
  const shouldReduceMotion = useReducedMotion()
  const [phase, setPhase] = useState<'idle' | 'sliding' | 'done'>('idle')
  const btnRef = useRef<HTMLButtonElement | null>(null)

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    if (phase !== 'idle') return

    const rect = btnRef.current?.getBoundingClientRect() || e.currentTarget.getBoundingClientRect()
    onAction(rect)

    if (shouldReduceMotion) {
      setPhase('done')
      window.setTimeout(() => setPhase('idle'), 1500)
      return
    }

    setPhase('sliding')
    window.setTimeout(() => {
      setPhase('done')
      window.setTimeout(() => {
        setPhase('idle')
      }, 1700)
    }, 1150)
  }

  const heightCls = size === 'lg' ? 'h-[54px] px-7 text-xs' : 'h-10 px-4 text-[11px]'
  const thumbSize = size === 'lg' ? 'h-9 w-9' : 'h-7 w-7'

  return (
    <motion.button
      ref={btnRef}
      type="button"
      onClick={handleClick}
      disabled={phase !== 'idle'}
      aria-live="polite"
      aria-busy={phase === 'sliding'}
      whileHover={phase === 'idle' && !shouldReduceMotion ? { scale: 1.015 } : undefined}
      whileTap={phase === 'idle' && !shouldReduceMotion ? { scale: 0.97 } : undefined}
      className={`relative inline-flex items-center justify-center overflow-hidden rounded-full border border-[#171717] font-ui font-semibold tracking-[0.16em] uppercase shadow-[0_12px_30px_rgba(23,23,23,0.16)] transition-colors cursor-pointer disabled:cursor-wait ${heightCls} ${
        phase === 'done'
          ? 'bg-[#B6F33A] text-[#171717]'
          : 'bg-[#171717] text-[#F4F1E8] hover:bg-[#232323]'
      } ${className}`}
    >
      {/* Darker inner sliding track inspired by Reference Video B */}
      <AnimatePresence>
        {phase === 'sliding' && (
          <motion.div
            key="track"
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-1 rounded-full bg-[#0A0A0A] flex items-center px-2 overflow-hidden"
          >
            <motion.div
              initial={{ x: -24, opacity: 0 }}
              animate={{ x: 165, opacity: 1 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-2"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#B6F33A] text-[#171717]">
                <Check className="h-3 w-3 stroke-[3]" />
              </span>
              <span
                aria-hidden="true"
                className={`${thumbSize} inline-flex items-center justify-center rounded-full border border-[#B6F33A]/70 bg-[#171717] font-display text-[10px] text-[#B6F33A] shadow-md`}
              >
                {productName.replace(/™/g, '').slice(0, 2).toUpperCase()}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait" initial={false}>
        {phase === 'idle' && (
          <motion.span
            key="idle-label"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 whitespace-nowrap"
          >
            {label}
          </motion.span>
        )}
        {phase === 'sliding' && (
          <motion.span key="spacer" className="opacity-0 select-none">
            {label}
          </motion.span>
        )}
        {phase === 'done' && (
          <motion.span
            key="done-label"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap"
          >
            <Check className="h-4 w-4 stroke-[2.5]" />
            <span>{successLabel}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  )
}

/* -------------------------------------------------------------------------- */
/* C. ADDITIONAL BUTTON ANIMATION VARIATIONS                                  */
/* -------------------------------------------------------------------------- */

/** 1. Arrow-Slide Pill Button: arrow glides out right & fresh arrow slides in from left */
export const ArrowSlideButton: React.FC<{
  children: React.ReactNode
  className?: string
  dark?: boolean
}> = ({ children, className = '', dark = true }) => {
  return (
    <span
      className={`group/arrow inline-flex items-center gap-3 rounded-full border px-6 py-3.5 font-ui text-xs font-medium tracking-[0.16em] uppercase transition-colors ${
        dark
          ? 'border-[#171717] bg-[#171717] text-[#F4F1E8] hover:bg-[#B6F33A] hover:text-[#171717]'
          : 'border-[#171717] bg-[#FAF8F2] text-[#171717] hover:bg-[#171717] hover:text-[#F4F1E8]'
      } ${className}`}
    >
      <span>{children}</span>
      <span className="relative inline-flex h-4 w-4 overflow-hidden">
        <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/arrow:translate-x-5" />
        <ArrowRight className="absolute inset-0 h-4 w-4 -translate-x-5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/arrow:translate-x-0" />
      </span>
    </span>
  )
}

/** 2. Text-Reveal Pill Button: vertical kinetic copy swap on hover */
export const TextRevealButton: React.FC<{
  label: string
  hoverLabel?: string
  onClick?: () => void
  className?: string
}> = ({ label, hoverLabel, onClick, className = '' }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group/rev relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full border border-[#171717] bg-[#171717] px-7 font-ui text-xs font-medium tracking-[0.16em] text-[#F4F1E8] uppercase hover:bg-[#B6F33A] hover:text-[#171717] transition-colors cursor-pointer ${className}`}
    >
      <span className="relative block h-4 overflow-hidden">
        <span className="block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/rev:-translate-y-full">
          {label}
        </span>
        <span
          aria-hidden="true"
          className="block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/rev:-translate-y-full"
        >
          {hoverLabel || label}
        </span>
      </span>
    </button>
  )
}

/** 3. Loading-to-Success Pill Button */
export const LoadingSuccessButton: React.FC<{
  label: string
  successLabel?: string
  onAction: () => boolean | void | Promise<boolean | void>
  className?: string
}> = ({ label, successLabel = 'DONE', onAction, className = '' }) => {
  const [state, setState] = useState<'idle' | 'loading' | 'success'>('idle')
  const handleClick = async () => {
    if (state !== 'idle') return
    const ok = await onAction()
    if (ok === false) return
    setState('loading')
    window.setTimeout(() => {
      setState('success')
      window.setTimeout(() => setState('idle'), 1500)
    }, 650)
  }
  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={state !== 'idle'}
      className={`inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#171717] px-6 font-ui text-xs font-semibold tracking-[0.16em] uppercase transition-colors cursor-pointer ${
        state === 'success'
          ? 'bg-[#B6F33A] text-[#171717]'
          : 'bg-[#171717] text-[#F4F1E8] hover:bg-[#2a2a2a]'
      } ${className}`}
    >
      {state === 'loading' && <Loader2 className="h-4 w-4 animate-spin text-[#B6F33A]" />}
      {state === 'success' && <Check className="h-4 w-4" />}
      <span>{state === 'success' ? successLabel : state === 'loading' ? 'WORKING...' : label}</span>
    </button>
  )
}

/** 4. Circular Expanding Button */
export const CircularExpandButton: React.FC<{
  label: string
  icon: React.ReactNode
  onClick?: () => void
  className?: string
}> = ({ label, icon, onClick, className = '' }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`group/ce relative inline-flex h-12 items-center gap-2.5 overflow-hidden rounded-full border border-[#171717]/30 bg-[#FAF8F2] px-5 font-ui text-xs tracking-[0.14em] text-[#171717] uppercase transition-colors hover:border-[#171717] cursor-pointer ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B6F33A] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/ce:scale-[32]"
      />
      <span className="relative z-10">{icon}</span>
      <span className="relative z-10">{label}</span>
    </button>
  )
}

/** 5. Animated Outline Button */
export const AnimatedOutlineButton: React.FC<{
  children: React.ReactNode
  onClick?: () => void
  className?: string
}> = ({ children, onClick, className = '' }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group/out relative inline-flex items-center justify-center overflow-hidden rounded-full border border-[#171717] px-6 py-3.5 font-ui text-xs tracking-[0.16em] text-[#171717] uppercase cursor-pointer ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -translate-y-full bg-[#171717] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/out:translate-y-0"
      />
      <span className="relative z-10 transition-colors duration-300 group-hover/out:text-[#F4F1E8]">
        {children}
      </span>
    </button>
  )
}
