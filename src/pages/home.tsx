// src/pages/home.tsx
// Home page — hero content layered directly over the video background.
// Follows CLAUDE.md: video ends exactly at footer bottom, no blank space.

import { VideoBackground } from '@/components/VideoBackground'
import { container, section, heading, subheading, hairline } from '@/components/ui'
import { Mail } from 'lucide-react'
import { siteConfig } from '@/data/siteConfig'

export const Home = () => {
  return (
    <>
      <VideoBackground className="pointer-events-none" />

      <main className="relative z-10 min-h-screen pointer-events-auto">
        <section id="hero" className={`${section} ${container} min-h-[120vh]`}>
          <div className="relative z-10 h-full flex items-center justify-center pointer-events-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className={heading('text-amber-400 mb-6')}>
                {siteConfig.tagline}
              </h1>
              <p className={subheading()}>{siteConfig.description}</p>
              <div className={hairline} />
              <a
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-md border border-white/10 px-6 py-3 text-sm font-medium transition-colors hover:text-amber-400 hover:bg-white/5"
                title="Contact me"
              >
                <Mail size={16} /> Get in touch
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
