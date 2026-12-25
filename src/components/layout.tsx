// src/components/layout.tsx
// Shared layout shell: Nav + outlet + Footer.
// Follows CLAUDE.md Visual & UI rules — direct-on-background, no heavy glassmorphism.

import { useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Mail, Phone, MapPin, X, Github, Linkedin, Youtube } from 'lucide-react'
import { siteConfig, isPlaceholder, socialIsConfigured } from '@/data/siteConfig'
import { container, hairline } from '@/components/ui'

const BrandIcons: Record<string, React.ComponentType<any>> = {
  github: Github,
  linkedin: Linkedin,
  x: X,
  youtube: Youtube,
}

interface NavLink {
  href: string
  label: string
}

const navLinks: NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/capabilities', label: 'Capabilities' },
  { href: '/contact', label: 'Contact' },
]

export const Nav = () => {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const emailConfigured = !isPlaceholder(siteConfig.email)

  return (
    <nav
      className={`fixed top-0 w-full z-50 border-b border-white/5 ${
        scrolled ? 'bg-black/60 backdrop-blur-md' : 'bg-transparent'
      } transition-colors duration-300`}
    >
      <div className={container}>
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-amber-600 flex items-center justify-center text-white font-bold text-xs">
              M
            </div>
            <span className="font-bold text-xl tracking-tight">MOALTech</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-3 py-2 rounded-md transition-colors ${
                  location.pathname === link.href
                    ? 'text-white bg-white/10'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {emailConfigured && (
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-gray-400 hover:text-white transition-colors"
                title="Email"
              >
                <Mail size={18} />
              </a>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 bg-black pt-12 pb-8">
      <div className={container}>
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded bg-amber-600 flex items-center justify-center text-white font-bold text-[10px]">
                M
              </div>
              <span className="font-bold text-lg tracking-tight">MOALTech</span>
            </div>
            <p className="text-sm text-gray-400 max-w-md">
              {siteConfig.founder} — {siteConfig.capabilities.join(', ')}.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:gap-8 text-sm">
            <div className="flex flex-col gap-2">
              <p className="font-medium text-white">Contact</p>
              {!isPlaceholder(siteConfig.email) && (
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
                >
                  <Mail size={14} /> {siteConfig.email}
                </a>
              )}
              {!isPlaceholder(siteConfig.phone) && (
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
                >
                  <Phone size={14} /> {siteConfig.phone}
                </a>
              )}
              {!isPlaceholder(siteConfig.location) && (
                <span className="text-gray-400 flex items-center gap-2">
                  <MapPin size={14} /> {siteConfig.location}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <p className="font-medium text-white">Follow</p>
              <div className="flex gap-3">
                {Object.entries(siteConfig.socials).map(([key, url]) => {
                  const Icon = BrandIcons[key]
                  const configured = socialIsConfigured(
                    key as keyof typeof siteConfig.socials,
                  )
                  return (
                    <a
                      key={key}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-2 rounded-md transition-colors ${
                        configured
                          ? 'text-white hover:bg-white/10'
                          : 'text-gray-600 cursor-not-allowed'
                      }`}
                      aria-disabled={!configured}
                      title={configured ? key : `Add ${key} URL in siteConfig.ts`}
                    >
                      <Icon size={16} />
                    </a>
                  )
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p className="font-medium text-white">Work</p>
              <nav className="flex flex-col gap-2 text-sm">
                {navLinks
                  .filter((l) => l.label !== 'Home')
                  .map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
              </nav>
            </div>
          </div>
        </div>

        <hr className={hairline} />

        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>© {currentYear} {siteConfig.founder}. All rights reserved.</p>
          <p>Designed and built by MOALTech.</p>
        </div>
      </div>
    </footer>
  )
}

interface LayoutProps {
  children: React.ReactNode
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col relative">
      <Nav />
      <main className="flex-grow relative z-10">{children}</main>
      <Footer />
    </div>
  )
}
