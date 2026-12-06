import React from 'react'
import { KineticText } from '../animations/KineticText'

interface SectionHeaderProps {
  eyebrow: string
  title: string
  description?: string
  dark?: boolean
  rightSlot?: React.ReactNode
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  dark = false,
  rightSlot
}) => {
  return (
    <div
      className={`flex flex-col md:flex-row md:items-end justify-between gap-6 border-b pb-8 ${
        dark ? 'border-[rgba(244,241,232,0.16)]' : 'border-[rgba(23,23,23,0.14)]'
      }`}
    >
      <div className="max-w-3xl">
        <p
          className={`font-ui text-[11px] tracking-[0.22em] uppercase ${
            dark ? 'text-[#B6F33A]' : 'text-[#8A8984]'
          }`}
        >
          {eyebrow}
        </p>
        <KineticText
          as="h2"
          text={title}
          className="mt-3 font-display text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.02] tracking-[-0.025em]"
        />
        {description && (
          <p
            className={`mt-4 max-w-2xl text-base sm:text-lg leading-relaxed ${
              dark ? 'text-[#B8B6AF]' : 'text-[#55544F]'
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  )
}
