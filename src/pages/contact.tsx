// src/pages/contact.tsx
// Contact page — dark canvas with orange accents.
// Two columns on desktop: details left, form right. Stacked on mobile.
// All details from src/data/siteConfig.ts; missing values are hidden.

import React, { useState } from 'react'
import { container, section, heading, subheading, hairline } from '@/components/ui'
import { Mail, Phone, MapPin, Github, Linkedin, X, Youtube, Copy, Check } from 'lucide-react'
import { siteConfig, isPlaceholder, socialIsConfigured } from '@/data/siteConfig'

interface ContactProps {
  id?: string
}

const capabilities = siteConfig.capabilities

interface FormData {
  name: string
  email: string
  scope: string
  budgetTimeline: string
  brief: string
}

export const Contact: React.FC<ContactProps> = ({ id }) => {
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    scope: capabilities[0] ?? '',
    budgetTimeline: '',
    brief: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [copied, setCopied] = useState(false)

  const emailConfigured = !isPlaceholder(siteConfig.email)
  const phoneConfigured = !isPlaceholder(siteConfig.phone)
  const locationConfigured = !isPlaceholder(siteConfig.location)
  const githubConfigured = socialIsConfigured('github')
  const linkedinConfigured = socialIsConfigured('linkedin')
  const xConfigured = socialIsConfigured('x')
  const youtubeConfigured = socialIsConfigured('youtube')

  const validate = (): boolean => {
    const next: Record<string, string> = {}
    if (!form.name.trim()) next.name = 'Name is required'
    if (!form.email.trim()) next.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = 'Enter a valid email address'
    if (!form.brief.trim()) next.brief = 'Tell me about your project'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    const subject = encodeURIComponent(
      `Portfolio inquiry from ${form.name} — ${form.scope}`,
    )
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nScope: ${form.scope}\nBudget/Timeline: ${form.budgetTimeline || 'Not specified'}\n\nBrief:\n${form.brief}`,
    )
    // Until a form service is connected, submit opens a pre-filled email.
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`
    setSubmitting(false)
  }

  const handleCopy = async () => {
    if (!emailConfigured) return
    try {
      await navigator.clipboard.writeText(siteConfig.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard unavailable
    }
  }

  return (
    <section id={id ?? 'contact'} className={`${section} ${container} relative z-10`}>
      {/* Header */}
      <div className="reveal reveal-delay-100 mb-16">
        <span className="inline-block mb-4 text-xs font-bold uppercase tracking-widest text-orange-500">
          Contact
        </span>
        <h1 className={heading('text-orange-500 mb-6')}>Get in touch</h1>
        <p className={`${subheading()} max-w-xl`}>
          Have a project in mind? Reach out for front-end development, UI/UX
          design, prompt engineering, AI full-stack web development, or AI
          video making.
        </p>
      </div>

      <div className="page-pad max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left column: contact details */}
          <div className="flex flex-col gap-8 lg:w-1/2">
          <div className="space-y-6">
            {emailConfigured && (
              <div className="reveal reveal-delay-100 p-6 rounded-lg border border-white/10 bg-black/20">
                <Mail size={24} className="mb-4 text-orange-500" />
                <p className="text-sm font-medium text-white mb-2">Email</p>
                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {siteConfig.email}
                  </a>
                  <button
                    onClick={handleCopy}
                    disabled={copied}
                    className="ml-2 p-1.5 rounded-md hover:bg-white/10 transition-colors"
                    title={copied ? 'Copied!' : 'Copy email'}
                  >
                    {copied ? <Check size={14} className="text-white" /> : <Copy size={14} className="text-gray-400" />}
                  </button>
                </div>
                {copied && (
                  <p className="mt-2 text-xs text-orange-400">Copied!</p>
                )}
              </div>
            )}
            {phoneConfigured && (
              <div className="reveal reveal-delay-200 p-6 rounded-lg border border-white/10 bg-black/20">
                <Phone size={24} className="mb-4 text-orange-500" />
                <p className="text-sm font-medium text-white mb-2">Phone</p>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </div>
            )}
            {locationConfigured && (
              <div className="reveal reveal-delay-200 p-6 rounded-lg border border-white/10 bg-black/20">
                <MapPin size={24} className="mb-4 text-orange-500" />
                <p className="text-sm font-medium text-white mb-2">Location</p>
                <span className="text-sm text-gray-400">{siteConfig.location}</span>
              </div>
            )}
          </div>

          <div className="reveal reveal-delay-300 p-6 rounded-lg border border-white/10 bg-black/20">
            <p className="text-sm font-medium text-white mb-4">Follow</p>
            <div className="flex gap-4">
              {githubConfigured && (
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-md hover:bg-white/10 transition-colors"
                  title="GitHub"
                >
                  <Github size={18} className="text-gray-300 hover:text-white" />
                </a>
              )}
              {linkedinConfigured && (
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-md hover:bg-white/10 transition-colors"
                  title="LinkedIn"
                >
                  <Linkedin size={18} className="text-gray-300 hover:text-white" />
                </a>
              )}
              {xConfigured && (
                <a
                  href={siteConfig.socials.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-md hover:bg-white/10 transition-colors"
                  title="X"
                >
                  <X size={18} className="text-gray-300 hover:text-white" />
                </a>
              )}
              {youtubeConfigured && (
                <a
                  href={siteConfig.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-md hover:bg-white/10 transition-colors"
                  title="YouTube"
                >
                  <Youtube size={18} className="text-gray-300 hover:text-white" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right column: form */}
        <div className="reveal reveal-delay-100 lg:w-1/2">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-white mb-1">
                  Name
                </label>
                <input
                  type="text"
                  className={`w-full rounded-md border border-white/10 bg-black/20 px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-orange-500 transition-colors ${
                    errors.name ? 'border-red-500' : ''
                  }`}
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1 text-xs text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-1">
                  Email
                </label>
                <input
                  type="email"
                  className={`w-full rounded-md border border-white/10 bg-black/20 px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-orange-500 transition-colors ${
                    errors.email ? 'border-red-500' : ''
                  }`}
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1 text-xs text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Project Scope
              </label>
              <div className="flex flex-wrap gap-2">
                {capabilities.map((cap) => (
                  <button
                    key={cap}
                    type="button"
                    onClick={() =>
                      setForm({ ...form, scope: cap })
                    }
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      form.scope === cap
                        ? 'bg-orange-600 text-white border-orange-600'
                        : 'border border-white/10 bg-black/20 text-gray-300 hover:text-white'
                    }`}
                  >
                    {cap}
                  </button>
                ))}
              </div>
              <input
                type="hidden"
                value={form.scope}
                onChange={(e) => setForm({ ...form, scope: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Budget / Timeline (optional)
              </label>
              <input
                type="text"
                className="w-full rounded-md border border-white/10 bg-black/20 px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-orange-500 transition-colors"
                placeholder="e.g. $2k–$5k, 4–6 weeks"
                value={form.budgetTimeline}
                onChange={(e) => setForm({ ...form, budgetTimeline: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Project Brief
              </label>
              <textarea
                rows={5}
                className={`w-full rounded-md border border-white/10 bg-black/20 px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-orange-500 transition-colors ${
                  errors.brief ? 'border-red-500' : ''
                }`}
                placeholder="Tell me about your project..."
                value={form.brief}
                onChange={(e) => setForm({ ...form, brief: e.target.value })}
                aria-invalid={!!errors.brief}
                aria-describedby={errors.brief ? 'brief-error' : undefined}
              />
              {errors.brief && (
                <p id="brief-error" className="mt-1 text-xs text-red-400">
                  {errors.brief}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-bold text-black transition-colors hover:bg-orange-600 hover:text-white disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? 'Opening email…' : 'Send message'}
            </button>
          </form>
        </div>
      </div>
      </div>

      <div className={hairline} />
      <p className="mt-8 text-xs text-gray-500 text-center">
        No form service is connected yet — submitting opens a pre-filled email
        in your default mail app. Nothing is stored or sent by this site.
      </p>
    </section>
  )
}
