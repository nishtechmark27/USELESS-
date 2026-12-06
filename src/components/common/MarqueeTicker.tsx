import React from 'react'

interface MarqueeTickerProps {
  items?: string[]
  dark?: boolean
  accent?: boolean
}

const DEFAULT_ITEMS = [
  'BUY NOTHING. GET EVERYTHING.',
  'ZERO PURPOSE',
  'CERTIFIED USELESSNESS',
  'EXTRAORDINARY OBJECTS',
  '100% NON-FUNCTIONAL',
  'FICTIONAL ARCHIVE',
  'SHADOW COMPANY EDITION'
]

export const MarqueeTicker: React.FC<MarqueeTickerProps> = ({
  items = DEFAULT_ITEMS,
  dark = false,
  accent = false
}) => {
  const repeated = [...items, ...items, ...items, ...items]

  return (
    <div
      className={`w-full overflow-hidden border-y py-3 select-none ${
        accent
          ? 'border-[#171717] bg-[#B6F33A] text-[#171717]'
          : dark
            ? 'border-[rgba(244,241,232,0.16)] bg-[#171717] text-[#F4F1E8]'
            : 'border-[rgba(23,23,23,0.14)] bg-[#F4F1E8] text-[#171717]'
      }`}
    >
      <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
        {repeated.map((text, idx) => (
          <span key={idx} className="inline-flex items-center gap-8 font-ui text-xs tracking-[0.2em] uppercase">
            <span>{text}</span>
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                accent ? 'bg-[#171717]' : 'bg-[#B6F33A]'
              }`}
              aria-hidden="true"
            />
          </span>
        ))}
      </div>
    </div>
  )
}
