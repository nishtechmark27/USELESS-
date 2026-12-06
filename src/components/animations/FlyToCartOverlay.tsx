import React from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { useStore } from '../../context/StoreContext'
import { ProductBadgeEmblem } from '../product/ProductBadgeEmblem'

export const FlyToCartOverlay: React.FC = () => {
  const { flyingItems } = useStore()
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion || flyingItems.length === 0) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]" aria-hidden="true">
      <AnimatePresence>
        {flyingItems.map((item) => (
          <motion.div
            key={item.id}
            initial={{
              x: item.startX - 36,
              y: item.startY - 36,
              scale: 1,
              opacity: 1,
              rotate: 0
            }}
            animate={{
              x: item.destX - 18,
              y: item.destY - 18,
              scale: 0.25,
              opacity: 0.15,
              rotate: 14
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 left-0 h-18 w-18 overflow-hidden rounded-full border-2 border-[#B6F33A] bg-[#171717] shadow-2xl"
          >
            <ProductBadgeEmblem
              name={item.productName}
              category={item.category}
              dark
              className="h-full w-full"
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
