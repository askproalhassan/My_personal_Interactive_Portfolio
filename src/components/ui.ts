// src/components/ui.ts
// Shared UI constants and helper classes.

export const container = 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'

export const section = 'relative py-16 lg:py-24'

export const hairline = 'border-t border-white/10 mb-8'

export const heading = (className = '') =>
  `text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight ${className}`

export const subheading = (className = '') =>
  `text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed ${className}`

export const surfaceTint = 'bg-white/5 border border-white/10 backdrop-blur-sm'

export const accentGradient =
  'bg-gradient-to-br from-amber-900/20 via-transparent to-red-900/20'
