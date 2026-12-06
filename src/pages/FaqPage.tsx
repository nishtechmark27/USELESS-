import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { KineticText } from '../components/animations/KineticText'

const FAQS = [
  {
    q: 'Are any USELESS™ products actually shipped or charged?',
    a: 'No. USELESS™ is a pure frontend luxury editorial web application created as a creative showcase. All prices, inventory statuses, and checkouts are strictly demonstrations.'
  },
  {
    q: 'Do I need to create an account or log in to shop?',
    a: 'Never. All 26 pages, product inspections, cart calculations, wishlists, and comparison tools work publicly without registration.'
  },
  {
    q: 'What happens if I open the Luxury Air Box?',
    a: 'The studio air merges irreversibly with your living room air. Fortunately, since the product is conceptual, it refreshes instantaneously.'
  },
  {
    q: 'Does the Invisible Umbrella work in heavy monsoons?',
    a: 'Yes—if your goal is experiencing 100% of the rain with architectural poise.'
  },
  {
    q: 'How is the Useless Meter calculated?',
    a: 'Each artifact is evaluated across zero-utility metrics: lack of firmware, absence of productivity, and sculptural dignity.'
  },
  {
    q: 'Who designed and built USELESS™?',
    a: 'Team Name: Shadow Company (Team ID: TEAM-26-OO13).'
  }
]

export const FaqPage: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="pt-28 sm:pt-32 pb-24 px-4 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="border-b border-[#171717]/15 pb-8">
          <p className="font-ui text-[11px] tracking-[0.2em] text-[#8A8984] uppercase">
            HELP CENTER OF NON-UTILITY
          </p>
          <KineticText
            as="h1"
            text="Frequently Asked Questions"
            className="mt-3 font-display text-4xl sm:text-6xl leading-none"
          />
        </div>

        <div className="mt-8 divide-y divide-[#171717]/15 border-b border-[#171717]/15">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                >
                  <span className="font-display text-xl sm:text-2xl">{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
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
                      <p className="pb-6 text-base leading-relaxed text-[#55544F]">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
