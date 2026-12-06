import React, { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

interface KineticTextProps {
  text: string
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div'
  mode?: 'words' | 'chars'
  delay?: number
  stagger?: number
  immediate?: boolean
}

export const KineticText: React.FC<KineticTextProps> = ({
  text,
  className = '',
  as = 'div',
  mode = 'words',
  delay = 0,
  stagger = 0.035,
  immediate = false
}) => {
  const shouldReduceMotion = useReducedMotion()
  const containerRef = useRef<HTMLDivElement | null>(null)
  const inView = useInView(containerRef, { once: true, amount: 0.05 })
  const shouldShow = immediate || inView || as === 'h1'
  const Tag = as

  if (shouldReduceMotion) {
    return <Tag className={className}>{text}</Tag>
  }

  const tokens = mode === 'chars' ? Array.from(text) : text.split(' ')

  return (
    <Tag ref={containerRef as React.Ref<never>} className={className} aria-label={text}>
      {tokens.map((token, idx) => (
        <span
          key={`${token}-${idx}`}
          className="inline-block overflow-hidden align-bottom"
          aria-hidden="true"
        >
          <motion.span
            className="inline-block"
            initial={{ y: '100%', opacity: 0 }}
            animate={shouldShow ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
            transition={{
              duration: 0.65,
              delay: delay + idx * stagger,
              ease: [0.16, 1, 0.3, 1]
            }}
          >
            {token === ' ' ? '\u00A0' : token}
            {mode === 'words' && idx < tokens.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
