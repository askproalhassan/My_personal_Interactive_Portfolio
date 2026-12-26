// src/components/layout.tsx
// Footer only — Navbar and frame-sequence background are rendered per page.

import React from 'react'
import { Link } from 'react-router-dom'
import { siteConfig, isPlaceholder, socialIsConfigured } from '@/data/siteConfig'
import { container } from '@/components/ui'
import { Mail, Phone, Github, Linkedin, X, Youtube } from 'lucide-react'

export const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 bg-black pt-20 pb-12">
      <div className={container}>
        {/* Top row: MA logo + intro */}
        <div className="flex flex-col lg:flex-row gap-12 mb-16">
          <div>
            <div className="w-8 h-8 rounded-md bg-orange-600 flex items-center justify-center text-white font-bold text-lg tracking-tight mb-3">
              MA
            </div>
            <p className="text-gray-300 max-w-sm leading-relaxed">
              MOALTech, by Mohammed Alhassan — front-end development, UI/UX
              design, prompt engineering, AI full-stack web development, and AI
              video making. Crafting digital experiences that feel effortless.
            </p>
          </div>

          {/* Page links */}
          <div className="flex flex-col gap-4">
            <p className="font-medium text-white uppercase text-xs tracking-widest">Pages</p>
            <nav className="flex flex-col gap-2">
              <Link
                to="/"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Home
              </Link>
              <Link
                to="/projects"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Projects
              </Link>
              <Link
                to="/capabilities"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Capabilities
              </Link>
              <Link
                to="/contact"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Contact
              </Link>
            </nav>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-4">
            <p className="font-medium text-white uppercase text-xs tracking-widest">Services</p>
            <ul className="flex flex-col gap-2 text-gray-300 text-sm">
              {siteConfig.capabilities.map((cap) => (
                <li key={cap}>{cap}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <p className="font-medium text-white uppercase text-xs tracking-widest">Contact</p>
            {!isPlaceholder(siteConfig.email) && (
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
              >
                <Mail size={16} /> {siteConfig.email}
              </a>
            )}
            {!isPlaceholder(siteConfig.phone) && (
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
              >
                <Phone size={16} /> {siteConfig.phone}
              </a>
            )}
            {!isPlaceholder(siteConfig.location) && (
              <span className="flex items-center gap-2 text-gray-400 text-sm">
                <span className="w-4 h-4 flex-shrink-0" />
                {siteConfig.location}
              </span>
            )}
          </div>
        </div>

        {/* Socials */}
        <div className="border-t border-white/10 pt-12 mb-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-orange-600 flex items-center justify-center text-white font-bold text-[10px] tracking-tight">
              MA
            </div>
            <span className="font-bold text-lg tracking-tight">MOALTech</span>
          </div>
          <div className="flex gap-4">
            {Object.entries(siteConfig.socials).map(([key, url]) => {
              const IconMap: Record<string, React.ElementType> = {
                github: Github,
                linkedin: Linkedin,
                x: X,
                youtube: Youtube,
              }
              const Icon = IconMap[key]
              const configured = socialIsConfigured(
                key as keyof typeof siteConfig.socials,
              )
              if (!Icon) return null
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
                  <Icon size={18} />
                </a>
              )
            })}
          </div>
          <div className="text-xs text-gray-500">
            © {currentYear} {siteConfig.founder}. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}
