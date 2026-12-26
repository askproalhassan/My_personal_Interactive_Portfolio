// src/components/Navbar.tsx
// Logo left; Home, Projects, Capabilities, Contact centered;
// white "Get in touch" pill with an orange arrow on the right.
// Links use client-side navigation via react-router-dom Link/NavLink.
// Mobile: hamburger/X menu portal-rendered into document.body, visible
// from any scroll position, with body-scroll lock.

import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { siteConfig, isPlaceholder } from '@/data/siteConfig'

interface NavItem {
  to: string
  label: string
}

const navItems: NavItem[] = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/capabilities', label: 'Capabilities' },
  { to: '/contact', label: 'Contact' },
]

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [frozen, setFrozen] = useState(false) // true on hover/focus
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const reducedMotion = useRef<boolean>(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Detect reduced motion once
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    reducedMotion.current = mq.matches
    const h = () => { reducedMotion.current = mq.matches }
    mq.addEventListener('change', h)
    return () => mq.removeEventListener('change', h)
  }, [])

  const clearTimer = () => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }

  // Auto-play loop: expand (2.5s CSS) → hold 3s → collapse (2.5s CSS) → rest 2.8s = 10.8s
  // Resumes after hover/focus. Cleared on unmount so no stacking across page changes.
  const startCycle = () => {
    clearTimer()
    if (reducedMotion.current || frozen) return
    setExpanded(true)
    timerRef.current = setTimeout(() => {
      if (frozen || reducedMotion.current) return
      setExpanded(false)
      timerRef.current = setTimeout(() => {
        if (frozen || reducedMotion.current) return
        startCycle()
      }, 5300) // 2.5s CSS collapse + 2.8s rest
    }, 5500) // 2.5s CSS expand + 3s hold
  }

  useEffect(() => {
    startCycle()
    return () => clearTimer()
  }, [frozen])

  // Lock body scroll while the menu is open; restore on close
  const toggleMenu = () => {
    const next = !menuOpen
    setMenuOpen(next)
    if (next) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }

  const closeMenu = () => {
    if (menuOpen) setMenuOpen(false)
  }

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const emailConfigured = !isPlaceholder(siteConfig.email)

  const panelContent = (
    <div
      className={`fixed top-[4rem] left-0 right-0 bottom-0 z-[60] bg-[#0c0a09] flex flex-col items-center justify-start pt-6 gap-8 px-6 overflow-y-auto ${
        menuOpen ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'
      } transition-all duration-300 ease-in-out`}
    >
      <div className="pointer-events-auto flex flex-col gap-4 text-center w-full">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={closeMenu}
            end={item.to === '/'}
            className={({ isActive }) =>
              `px-6 py-4 text-xl font-bold uppercase tracking-widest transition-colors w-full text-center border-b border-white/10 pb-4 last:border-0 ${
                isActive
                  ? 'text-orange-500 bg-white/5'
                  : 'text-gray-400 hover:text-white'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>
      <div className="pointer-events-auto mt-auto flex gap-4 justify-center">
        {emailConfigured && (
          <a
            href={`mailto:${siteConfig.email}`}
            className="px-6 py-3 rounded-full border border-white/10 text-sm font-bold text-white hover:text-orange-500 hover:bg-white/5 transition-colors"
          >
            Email
          </a>
        )}
        <Link
          to="/contact"
          onClick={closeMenu}
          className="px-6 py-3 rounded-full bg-white text-black font-bold text-sm hover:bg-orange-600 hover:text-white transition-colors"
        >
          Get in touch
        </Link>
      </div>
    </div>
  )

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-[50] border-b border-white/5 ${
          menuOpen
            ? 'bg-[#0c0a09]'
            : scrolled
              ? 'bg-black/80 backdrop-blur'
              : 'bg-transparent'
        } transition-colors duration-300`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo left — animated MA <-> MOALTech */}
            <Link
              to="/"
              className="logo-link flex items-center gap-2"
              aria-label="MOALTech home"
              onMouseEnter={() => setFrozen(true)}
              onMouseLeave={() => setFrozen(false)}
              onFocus={() => setFrozen(true)}
              onBlur={() => setFrozen(false)}
            >
              <div
                className={`logo-slot flex items-center justify-center`}
              >
                <div
                  className={`logo-box rounded-md flex items-center justify-center text-white font-bold ${
                    expanded ? 'expanded' : ''
                  }`}
                  role="img"
                  aria-hidden="true"
                >
                  <span className="logo-letters">
                    M
                    <span className="logo-letter-o">O</span>
                    A
                    <span className="logo-letter-ltech">LTech</span>
                  </span>
                </div>
              </div>
            </Link>

            {/* Desktop nav centered */}
            <div className="hidden lg:flex items-center gap-10 text-sm font-medium uppercase tracking-wider">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative px-3 py-2 rounded-md transition-colors ${
                      isActive
                        ? 'text-white bg-white/10'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            {/* Right: email icon (desktop) + Get in touch pill */}
            <div className="hidden lg:flex items-center gap-6">
              {emailConfigured && (
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-gray-400 hover:text-white transition-colors"
                  title="Email"
                >
                  <span className="sr-only">Email</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </a>
              )}
              <Link
                to="/contact"
                className="relative inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-black transition-colors hover:bg-orange-600 hover:text-white group"
              >
                Get in touch
                <svg
                  className="group-hover:translate-x-1 transition-transform w-4 h-4"
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Mobile hamburger — single button showing either Menu or X, never both */}
            <button
              onClick={toggleMenu}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden touch-target rounded-md hover:bg-white/10 transition-colors flex items-center justify-center"
            >
              {menuOpen ? <X size={26} strokeWidth={2.5} className="text-white" /> : <Menu size={26} strokeWidth={2.5} className="text-white" />}
            </button>
          </div>
        </div>
      </nav>
      {menuOpen && createPortal(panelContent, document.body)}
    </>
  )
}
