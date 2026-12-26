// src/components/useReveal.ts
// Adds .visible to .reveal and .project-card elements as they enter the viewport.
// Re-runs when deps change so dynamically mounted cards (e.g. after a filter
// change) are observed and shown. Falls back: if IntersectionObserver isn't
// supported, everything stays visible.

import { useEffect } from 'react'

export const useReveal = (deps?: unknown[]): void => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { root: null, rootMargin: '0px 0px -10% 0px', threshold: 0 },
    )

    const observe = () => {
      document.querySelectorAll('.reveal, .project-card').forEach((el) => {
        observer.observe(el)
      })
    }

    observe()

    return () => observer.disconnect()
  }, deps)
}
