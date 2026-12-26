// src/pages/capabilities.tsx
// Capabilities page — dark canvas with orange accents, alternating section
// backgrounds, capability rows, tools strip, process timeline, FAQ accordion.

import React from 'react'
import { Link as RLLink } from 'react-router-dom'
import { heading, subheading } from '@/components/ui'
import { Code2, Palette, MessageCircle, Code, Play, Link } from 'lucide-react'
interface CapabilitiesProps {
  id?: string
}

interface Capability {
  id: string
  num: string
  title: string
  description: string
  icon: React.ElementType
  deliverables: string[]
  tools: string[]
  relatedProjectId?: string
}

const capabilities: Capability[] = [
  {
    id: 'front-end-development',
    num: '01',
    title: 'Front-end Development',
    description:
      'Responsive web interfaces built for speed and clarity. I focus on clean markup, smooth interactions, and performance that keeps visitors engaged.',
    icon: Code2,
    deliverables: [
      'Responsive layouts',
      'Micro-interactions',
      'Performance optimization',
      'Cross-browser compatibility',
    ],
    tools: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    relatedProjectId: undefined, // will match Travel Booking / Portfolio below
  },
  {
    id: 'ui-ux-design',
    num: '02',
    title: 'UI/UX Design',
    description:
      'Interfaces designed around how people actually use them. Wireframes, design systems, and accessibility-first thinking from mobile up.',
    icon: Palette,
    deliverables: [
      'Wireframes',
      'Design systems',
      'Accessibility review',
      'Mobile-first prototypes',
    ],
    tools: ['Figma', 'User flows', 'Prototyping', 'Accessibility'],
    relatedProjectId: undefined,
  },
  {
    id: 'prompt-engineering',
    num: '03',
    title: 'Prompt Engineering',
    description:
      'System prompts, CLAUDE.md rules, and agentic coding workflows that make AI tools reliable and repeatable. Outputs are evaluated before they reach you.',
    icon: MessageCircle,
    deliverables: [
      'System prompts',
      'CLAUDE.md rules',
      'Agentic coding setup',
      'Output evaluation',
    ],
    tools: ['Claude', 'Prompt design', 'Evaluation', 'Automation'],
    relatedProjectId: undefined,
  },
  {
    id: 'ai-full-stack',
    num: '04',
    title: 'AI Full-Stack Web Development',
    description:
      'End-to-end web applications with APIs, databases, authentication, and LLM integration. Built to ship and scale.',
    icon: Code,
    deliverables: [
      'API design',
      'Database setup',
      'Authentication',
      'LLM integration',
    ],
    tools: ['React', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    relatedProjectId: 'online-voting-system',
  },
  {
    id: 'ai-video',
    num: '05',
    title: 'AI Video Making',
    description:
      'Cinematic web visuals and scroll-scrubbed video sequences encoded with ffmpeg. Motion that supports the story without distracting from it.',
    icon: Play,
    deliverables: [
      'Cinematic web visuals',
      'ffmpeg encoding',
      'Scroll-scrubbed video',
      'Poster frames',
    ],
    tools: ['ffmpeg', 'Video editing', 'Motion design', 'Web integration'],
    relatedProjectId: undefined,
  },
]

interface AccordionItem {
  question: string
  answer: string
}

const faqItems: AccordionItem[] = [
  {
    question: 'What do I need to start a project?',
    answer:
      'Just a brief on what you want to build and who it’s for. We’ll clarify scope, timeline, and deliverables before any work begins.',
  },
  {
    question: 'How is progress shared during the build?',
    answer:
      'I share a live preview link as work progresses so you can see changes in real time and give feedback along the way.',
  },
  {
    question: 'Can you improve an existing site?',
    answer:
      'Yes — I can audit your current site and redesign or rebuild it with better performance, accessibility, and maintainability.',
  },
]

export const Capabilities: React.FC<CapabilitiesProps> = ({ id }) => {
  const [openFaq, setOpenFaq] = React.useState<number | null>(null)

  return (
    <section id={id ?? 'capabilities'} className="relative z-10 section-pad">
      <div className="page-pad max-w-7xl mx-auto">
        {/* Hero */}
        <div className="reveal reveal-delay-100 mb-16 border-t border-white/10 pt-10 lg:pt-16">
        <span className="inline-block mb-4 text-xs font-bold uppercase tracking-widest text-orange-500">
          Capabilities
        </span>
        <h1 className="text-fluid-h2 font-extrabold text-orange-500 mb-4">What MOALTech Builds</h1>
        <p className="text-fluid-body text-gray-300 leading-relaxed">
          I’m Mohammed Alhassan, founder of MOALTech. I build responsive web
          applications and design systems that feel effortless to use — from
          front-end interfaces to AI full-stack platforms and cinematic web
          video.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <RLLink
            to="/contact"
            className="btn-touch inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition-colors hover:bg-orange-600 hover:text-white"
          >
            Start a Project
          </RLLink>
          <RLLink
            to="/projects"
            className="btn-touch inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-bold text-white transition-colors hover:text-orange-400 hover:border-orange-500"
          >
            View Projects
          </RLLink>
        </div>
      </div>

      {/* Capability rows */}
      <div className="space-y-8">
        {capabilities.map((cap, i) => (
          <div
            key={cap.id}
            className={`reveal reveal-delay-${(i + 1) * 100} rounded-lg border border-white/10 bg-black/5 transition-colors hover:border-white/20 hover:bg-white/5 overflow-hidden ${
              i % 2 === 0 ? 'bg-white/3' : ''
            }`}
          >
            <div className="p-6 md:p-8">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-6">
                <div className="flex flex-col items-start md:items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center text-white font-extrabold text-2xl">
                    {cap.num}
                  </div>
                  <cap.icon className="w-6 h-6 text-orange-500" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">{cap.title}</h3>
                  <p className="text-gray-300 leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              </div>

              {/* What you get */}
              <div className="border-t border-white/5 pt-6">
                <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">
                  What you get
                </h4>
                <ul className="grid md:grid-cols-2 gap-3">
                  {cap.deliverables.map((d) => (
                    <li key={d} className="text-sm text-gray-300 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tool tags */}
              <div className="mt-6 pt-6 border-t border-white/5">
                <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">
                  Tools
                </h4>
                <div className="flex flex-wrap gap-2">
                  {cap.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1.5 rounded-md text-xs font-medium border border-white/10 bg-white/5 text-amber-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Related work */}
              {cap.relatedProjectId && (
                <div className="mt-6 pt-6 border-t border-white/5 flex items-center gap-3">
                  <Link size={16} className="text-gray-400" />
                  <RLLink
                    to={`/projects#${cap.relatedProjectId}`}
                    className="text-sm font-medium text-orange-500 hover:text-orange-400 transition-colors"
                  >
                    View related project
                  </RLLink>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Tools strip */}
      <div
        className="reveal reveal-delay-100 mt-20 border-t border-white/10 pt-12 pb-12 bg-white/3"
      >
        <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-10 text-center">
          Tools I Use
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-sm font-bold text-orange-500 uppercase tracking-wider mb-4">
              Front-end
            </h3>
            <div className="flex flex-wrap gap-2">
              {['React', 'TypeScript', 'Vite', 'Tailwind CSS'].map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-md text-xs font-medium border border-white/10 bg-white/5 text-amber-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold text-orange-500 uppercase tracking-wider mb-4">
              Back-end
            </h3>
            <div className="flex flex-wrap gap-2">
              {['Supabase', 'APIs', 'Databases', 'Authentication'].map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-md text-xs font-medium border border-white/10 bg-white/5 text-amber-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold text-orange-500 uppercase tracking-wider mb-4">
              Workflow
            </h3>
            <div className="flex flex-wrap gap-2">
              {['HTML', 'CSS', 'JavaScript', 'ffmpeg', 'Git'].map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-md text-xs font-medium border border-white/10 bg-white/5 text-amber-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Process timeline */}
      <div className="reveal reveal-delay-100 mt-20 border-t border-white/10 pt-12 pb-12">
        <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-10">
          How We Work
        </h2>
        <div className="relative">
          <div className="absolute left-10 top-0 bottom-0 w-0.5 bg-white/10" />
          {[
            {
              num: '01',
              title: 'Discovery & Specs',
              desc: 'We clarify your goals, audience, and deliverables before any code is written.',
              receive: 'Project brief and scope',
            },
            {
              num: '02',
              title: 'Build & Integrate',
              desc: 'I build the interface, connect data and services, and integrate AI where it adds value.',
              receive: 'Working preview link',
            },
            {
              num: '03',
              title: 'Polish & Ship',
              desc: 'Performance, accessibility, and cross-device checks go live with you.',
              receive: 'Launched site',
            },
          ].map((step) => (
            <div
              key={step.num}
              className="relative pl-16 mb-12 last:mb-0"
            >
              <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-orange-600 border-2 border-black flex items-center justify-center text-white font-bold text-sm z-10">
                {step.num}
              </div>
              <div className="bg-black/5 border border-white/10 rounded-lg p-6 relative z-0">
                <h4 className="font-bold text-white mb-2">{step.title}</h4>
                <p className="text-gray-300 text-sm mb-3">{step.desc}</p>
                <p className="text-xs font-medium text-orange-400">
                  You receive: {step.receive}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ accordion */}
      <div className="reveal reveal-delay-100 mt-20 border-t border-white/10 pt-12 pb-12 bg-white/3">
        <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-10">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {faqItems.map((item, i) => (
            <div
              key={item.question}
              className={`border border-white/10 rounded-lg overflow-hidden transition-colors ${
                openFaq === i ? 'bg-white/5' : ''
              }`}
            >
              <button
                onClick={() =>
                  setOpenFaq(openFaq === i ? null : i)
                }
                className="flex items-center justify-between w-full px-6 py-4 text-left transition-colors"
              >
                <span className="text-sm font-medium text-white">
                  {item.question}
                </span>
                <span className={`text-orange-500 transition-transform ${openFaq === i ? 'rotate-180' : ''}`}>
                  ▾
                </span>
              </button>
              {openFaq === i && (
                <div className="px-6 pb-4 text-gray-400 text-sm leading-relaxed">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Closing band */}
      <div className="reveal reveal-delay-100 mt-20 pt-16 pb-8 text-center">
        <h2 className={heading('text-orange-500 mb-6')}>Ready to start?</h2>
        <p className={`${subheading()} max-w-xl mx-auto mb-8`}>
          Let’s build your next project — from front-end interface to AI
          full-stack platform.
        </p>
        <a
          href="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-bold text-black transition-colors hover:bg-orange-600 hover:text-white"
        >
          Start a Project
        </a>
      </div>
      </div>
    </section>
  )
}
