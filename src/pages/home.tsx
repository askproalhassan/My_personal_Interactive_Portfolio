// src/pages/home.tsx
// Home page — hero content layered over a scroll-scrubbed JPG frame sequence.
// Plus Jakarta Sans typography, orange-red accents, narrow side margins,
// light dark overlay, no blur/glass panels.

import { Link } from 'react-router-dom'
import { FrameSequence } from '@/components/FrameSequence'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/layout'

const statItems = [
  { num: '#01', label: 'Front-end Development' },
  { num: '#02', label: 'UI/UX Design' },
  { num: '#03', label: 'AI Full-Stack' },
  { num: '#04', label: 'AI Video Making' },
]

const projects = [
  {
    title: 'Travel Booking',
    desc: 'A travel and tour website where visitors can explore destinations and book trips online.',
    image: '/assets/projects/travel.png',
    link: 'https://askproalhassan.github.io/Travel/',
  },
  {
    title: 'Portfolio Site',
    desc: 'A personal portfolio presenting background and skills in a clean, easy-to-navigate layout.',
    image: '/assets/projects/portfolio.png',
    link: 'https://askproalhassan.github.io/Portfolio/',
  },
  {
    title: 'Voting System',
    desc: 'A web-based voting system to cast votes online and view results through a responsive interface.',
    image: '/assets/projects/voting.png',
    link: '#',
  },
]

const skills = [
  'Front-end Development',
  'UI/UX Design',
  'Prompt Engineering',
  'AI Full-Stack Web Development',
  'AI Video Making',
]

export const Home = () => {
  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Frame sequence background */}
      <FrameSequence className="pointer-events-none" />

      {/* Light dark overlay so text stays readable */}
      <div className="fixed inset-0 z-10 bg-black/20 pointer-events-none" />

      <Navbar />

      <main className="relative z-20 flex-grow">
        {/* Hero */}
        <section className="relative min-h-[100svh] flex flex-col lg:flex-row items-start lg:items-center px-4 sm:px-6 lg:px-8 pt-24 lg:pt-20 pb-20">
          <div className="lg:w-1/2 mb-12 lg:mb-0 pr-8 z-10 relative w-full">
            <span className="inline-block mb-3 text-[11px] font-bold uppercase tracking-widest text-orange-500">
              Hey, I'm
            </span>
            <h1 className="text-[42px] lg:text-[80px] font-extrabold text-white leading-[1.08] mb-6 max-w-full lg:max-w-[510px]">
              Mohammed<br />Alhassan
            </h1>
            <p className="text-[18px] text-gray-300 max-w-lg leading-relaxed mb-8">
              Web Developer
            </p>
            <Link
              to="/contact"
              className="btn-touch inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-black transition-colors hover:bg-orange-600 hover:text-white group"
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

          <div className="lg:w-1/2 flex flex-col items-start lg:items-end text-left lg:text-right z-10 relative mb-12 lg:mb-0 w-full">
            <div className="mb-6">
              <span className="inline-block mb-2 text-[11px] font-bold uppercase tracking-widest text-orange-500">
                Philosophy
              </span>
              <p className="text-[26px] font-bold text-white leading-tight">
                Great websites should feel effortless.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-[10px] lg:gap-[12px] lg:w-[330px]">
              {statItems.map((item) => (
                <div key={item.num} className="min-h-[68px] border border-white/25 bg-black/30 rounded-lg flex flex-col items-start justify-center px-3 py-2 text-left">
                  <span className="block text-[13px] font-bold text-orange-500 leading-none">{item.num}</span>
                  <span className="block text-[13px] text-[#bdb5b1] leading-[1.35]">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section className="border-t border-white/10 section-pad">
          <div className="page-pad max-w-3xl mx-auto">
            <h2 className="text-fluid-h2 font-extrabold text-white mb-6">About</h2>
            <p className="text-fluid-body text-gray-300 leading-relaxed mb-6">
              I'm Mohammed Alhassan, founder of MOALTech. I work across front-end
              development, UI/UX design, prompt engineering, AI full-stack web
              development, and AI video making — crafting digital experiences that
              feel effortless.
            </p>
            <p className="text-fluid-body text-gray-300 leading-relaxed">
              Every project starts with clean design and ends with code that just works.
            </p>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="bg-white/5 section-pad">
          <div className="page-pad max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-4">
              <h2 className="text-fluid-h2 font-extrabold text-white">Featured Projects</h2>
              <a
                href="/projects"
                className="btn-touch text-sm font-bold text-orange-500 hover:text-orange-400 transition-colors uppercase tracking-wider"
              >
                View all
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((proj) => (
                <article
                  key={proj.title}
                  className="project-card reveal group relative p-5 rounded-lg border border-white/10 bg-black/20 hover:border-white/20 transition-colors"
                >
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-44 md:h-48 object-cover rounded-lg mb-4 shadow-lg"
                    loading="lazy"
                  />
                  <h3 className="text-xl font-bold text-white mb-2">{proj.title}</h3>
                  <p className="text-sm text-gray-400 mb-4 line-clamp-2">{proj.desc}</p>
                  {proj.link !== '#' ? (
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-bold text-orange-500 hover:text-orange-400 transition-colors"
                    >
                      View project
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                      Not yet deployed
                    </span>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="border-t border-white/10 section-pad">
          <div className="page-pad max-w-3xl mx-auto">
            <h2 className="text-fluid-h2 font-extrabold text-white mb-6">Skills</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {skills.map((skill) => (
                <button
                  key={skill}
                  className="btn-touch px-4 py-3 rounded-md border border-white/10 bg-black/30 text-sm font-medium text-gray-300 hover:text-white hover:border-orange-500 hover:bg-orange-500/10 transition-colors"
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="section-pad text-center">
          <div className="page-pad max-w-2xl mx-auto">
            <h2 className="text-fluid-h2 font-extrabold text-white mb-6">
              Ready to build something great?
            </h2>
            <p className="text-fluid-body text-gray-300 mb-10">
              Let's talk about your next project.
            </p>
            <a
              href="/contact"
              className="btn-touch inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-bold text-black transition-colors hover:bg-orange-600 hover:text-white group"
            >
              Get in touch
              <svg
                className="group-hover:translate-x-1 transition-transform w-5 h-5"
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
