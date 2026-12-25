// src/pages/contact.tsx
// Contact page — contact details only, no form.
// Shows only details filled in siteConfig.ts; bracketed placeholders are hidden.
// Matches Home / Projects style: dark canvas, amber accents, no heavy glassmorphism.

import { container, section, heading, subheading, hairline, surfaceTint } from '@/components/ui'
import { Mail, Phone, Github, Linkedin } from 'lucide-react'
import { siteConfig, isPlaceholder, socialIsConfigured } from '@/data/siteConfig'

export const Contact = () => {
  const emailConfigured = !isPlaceholder(siteConfig.email)
  const phoneConfigured = !isPlaceholder(siteConfig.phone)
  const githubConfigured = socialIsConfigured('github')
  const linkedinConfigured = socialIsConfigured('linkedin')

  return (
    <div className={`${section} ${container}`}>
      <h2 className={heading('text-amber-400 mb-6')}>Contact</h2>
      <p className={`${subheading()} mb-12`}>
        Reach out for front-end development, UI/UX design, prompt engineering,
        AI full-stack web development, or AI video making projects.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        {emailConfigured && (
          <div className={`p-6 rounded-md border border-white/5 ${surfaceTint}`}>
            <Mail size={24} className="mb-4 text-amber-400" />
            <p className="text-sm font-medium text-white mb-2">Email</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              {siteConfig.email}
            </a>
          </div>
        )}
        {phoneConfigured && (
          <div className={`p-6 rounded-md border border-white/5 ${surfaceTint}`}>
            <Phone size={24} className="mb-4 text-amber-400" />
            <p className="text-sm font-medium text-white mb-2">Phone / WhatsApp</p>
            <a
              href={`tel:${siteConfig.phone}`}
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              {siteConfig.phone}
            </a>
          </div>
        )}
        {githubConfigured && (
          <div className={`p-6 rounded-md border border-white/5 ${surfaceTint}`}>
            <Github size={24} className="mb-4 text-amber-400" />
            <p className="text-sm font-medium text-white mb-2">GitHub</p>
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              {siteConfig.socials.github}
            </a>
          </div>
        )}
        {linkedinConfigured && (
          <div className={`p-6 rounded-md border border-white/5 ${surfaceTint}`}>
            <Linkedin size={24} className="mb-4 text-amber-400" />
            <p className="text-sm font-medium text-white mb-2">LinkedIn</p>
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              {siteConfig.socials.linkedin}
            </a>
          </div>
        )}
      </div>

      {(!emailConfigured && !phoneConfigured && !githubConfigured && !linkedinConfigured) && (
        <div className="mt-12 p-6 rounded-md border border-white/10 bg-white/5 text-center">
          <p className="text-gray-400 text-sm">
            Contact details not yet configured. Add your email, phone, GitHub, and
            LinkedIn in src/data/siteConfig.ts.
          </p>
        </div>
      )}

      <div className={hairline} />
    </div>
  )
}
