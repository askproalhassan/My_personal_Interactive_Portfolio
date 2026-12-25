// src/data/siteConfig.ts
// -----------------------------------------------------------
// EDIT THIS FILE to fill in your personal details.
// Every value below that still reads "[YOUR_...]" will be treated
// as a placeholder — links/buttons for those values are hidden/disabled.
// -----------------------------------------------------------

export interface Socials {
  github: string
  linkedin: string
  x: string
  youtube: string
}

export interface SiteConfig {
  brand: string
  founder: string
  tagline: string
  description: string
  email: string
  phone: string
  location: string
  socials: Socials
  video: {
    source: string   // source video (you provide): public/assets/hero-source.mp4
    web: string      // processed web copy: /assets/hero-bg.mp4
    poster: string   // poster frame: /assets/hero-poster.jpg
  }
  capabilities: string[]
}

export const siteConfig: SiteConfig = {
  brand: 'MOALTech',
  founder: 'Mohammed Alhassan',
  tagline: 'Sharp. Technical. Editorial.',
  description:
    'Front-end Development, UI/UX Design, Prompt Engineering, AI Full-Stack Web Development, AI Video Making',
  email: '[YOUR_EMAIL]',
  phone: '[YOUR_PHONE]',
  location: '[YOUR_LOCATION]',
  socials: {
    github: '[YOUR_GITHUB_URL]',
    linkedin: '[YOUR_LINKEDIN_URL]',
    x: '[YOUR_X_URL]',
    youtube: '[YOUR_YOUTUBE_URL]',
  },
  video: {
    source: '/assets/hero-source.mp4',
    web: '/assets/hero-bg.mp4',
    poster: '/assets/hero-poster.jpg',
  },
  capabilities: [
    'Front-end Development',
    'UI/UX Design',
    'Prompt Engineering',
    'AI Full-Stack Web Development',
    'AI Video Making',
  ],
}

// Helpers -----------------------------------------------------------

export const isPlaceholder = (value: string): boolean => {
  return value.startsWith('[YOUR_') && value.endsWith(']')
}

export const socialIsConfigured = (key: keyof Socials): boolean => {
  return !isPlaceholder(siteConfig.socials[key])
}
