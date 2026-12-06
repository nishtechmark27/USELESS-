import React from 'react'
import type { ProductCategory } from '../../types'

interface ProductBadgeEmblemProps {
  name: string
  sku?: string
  category?: ProductCategory | string
  className?: string
  dark?: boolean
}

function getAccentColor(category?: string): string {
  switch (category) {
    case 'Motorsport Absurdia':
      return '#1D6FE8'
    case 'Surreal Couture':
      return '#D8B35C'
    case 'Silent Tech':
      return '#B6F33A'
    case 'Atmospheric Goods':
      return '#8BC6EC'
    default:
      return '#B6F33A'
  }
}

export const ProductBadgeEmblem: React.FC<ProductBadgeEmblemProps> = ({
  name,
  sku = 'USL-3D',
  category,
  className = 'h-full w-full',
  dark = true
}) => {
  const accent = getAccentColor(category)
  const initials = name
    .replace(/™/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('')

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden border select-none ${
        dark
          ? 'border-[#F4F1E8]/15 bg-[#121212] text-[#F4F1E8]'
          : 'border-[#171717]/15 bg-[#EAE5D7] text-[#171717]'
      } ${className}`}
    >
      <svg
        viewBox="0 0 64 64"
        className="h-3/4 w-3/4 opacity-85"
        fill="none"
        stroke={accent}
        strokeWidth="1.8"
      >
        <polygon points="32,8 54,20 54,44 32,56 10,44 10,20" />
        <line x1="32" y1="8" x2="32" y2="32" />
        <line x1="32" y1="32" x2="54" y2="20" />
        <line x1="32" y1="32" x2="10" y2="20" />
        <line x1="32" y1="32" x2="32" y2="56" />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-display text-xs tracking-wider">
        {initials}
      </span>
      <span className="sr-only">{sku}</span>
    </div>
  )
}
