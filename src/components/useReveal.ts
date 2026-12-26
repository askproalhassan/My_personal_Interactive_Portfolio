// src/components/useReveal.ts
// Adds .visible to .reveal and .project-card elements as they enter the viewport.
// Re-runs on route change (via deps) so newly mounted page content is observed.
// Content is visible by default in CSS; JS applies a hidden starting state only
// after attaching the observer, so it can never stay invisible.
// Falls back: if IntersectionObserver isn't supported, everything stays visible.

import { useEffect } from 'react'

export const useReveal = (deps?: unknown[]): void => {
  useEffect(() => {
    const hiddenClass = 'reveal-hidden'

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  entry.target.classList.add('visible')
                  entry.target.classList.remove(hiddenClass)
                  observer?.unobserve(entry.target)
                }
              })
            },
            { root: null, rootMargin: '0px 0px -10% 0px', threshold: 0 },
          )
        : null

    // Apply hidden starting state via JS (not CSS) so content is never stuck
    // invisible if the observer is torn down or JS fails.
    const hideAndObserve = () => {
      document.querySelectorAll('.reveal, .project-card').forEach((el) => {
        el.classList.add(hiddenClass)
        if (observer) observer.observe(el)
      })
    }

    hideAndObserve()

    // Observe late-mounted content (e.g. after route change or filter change)
    const mo =
      typeof MutationObserver !== 'undefined'
        ? new MutationObserver((mutations) => {
            for (const mutation of mutations) {
              for (const node of mutation.addedNodes) {
                if ((node as Element).nodeType !== 1) continue
                const el = node as Element
                if (
                  el.classList.contains('reveal') ||
                  el.classList.contains('project-card')
                ) {
                  el.classList.add(hiddenClass)
                  if (observer) observer.observe(el)
                }
                el.querySelectorAll('.reveal, .project-card').forEach((child) => {
                  child.classList.add(hiddenClass)
                  if (observer) observer.observe(child)
                })
              }
            }
          })
        : null

    if (mo) mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer?.disconnect()
      mo?.disconnect()
      // Remove JS-added hidden class so content stays visible after cleanup
      document
        .querySelectorAll(`.${hiddenClass}, .reveal, .project-card`)
        .forEach((el) => {
          el.classList.remove(hiddenClass, 'visible')
        })
    }
  }, deps)
}
