// src/pages/projects.tsx
// Projects page — dark canvas with orange-red accents, pill filters,
// project cards with fade-in + hover zoom. Built per project spec.

import React from 'react'
import { hairline } from '@/components/ui'
import { useReveal } from '@/components/useReveal'
import { projects, projectFilters, projectSections, type Project } from '@/data/projects'

interface ProjectsProps {
  id?: string
}

export const Projects: React.FC<ProjectsProps> = ({ id }) => {
  const [activeFilter, setActiveFilter] = React.useState<string>('all')
  useReveal([activeFilter])

  // AI Video section and filter hide automatically when no AI Video projects exist
  const hasAiVideoProjects = projects.some((p) => p.section === 'ai-video')
  const visibleFilters = hasAiVideoProjects
    ? projectFilters
    : projectFilters.filter((f) => f.id !== 'ai-video')

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.section === activeFilter)

  const hasProjects = filteredProjects.length > 0

  const getSection = (id: Project['section']) =>
    projectSections.find((s) => s.id === id)?.title

  const sectionProjects = (id: Project['section']) =>
    projects.filter((p) => p.section === id && (activeFilter === 'all' || activeFilter === id))

  return (
    <section id={id ?? 'projects'} className="relative z-10 section-pad">
      <div className="page-pad max-w-7xl mx-auto">
        {/* Header */}
        <div className="reveal reveal-delay-100 mb-10">
          <span className="inline-block mb-3 text-xs font-bold uppercase tracking-widest text-orange-500">
            Selected Work
          </span>
          <h1 className="text-fluid-h2 font-extrabold text-orange-500 mb-4">Projects &amp; Case Studies</h1>
          <p className="text-fluid-body text-gray-300 leading-relaxed">
            A selection of work spanning AI full-stack development, UI/UX design,
            front-end systems, and AI video making.
          </p>
        </div>

        {/* Pill filters */}
        <div className="reveal reveal-delay-100 flex flex-wrap gap-2 mb-12">
          {visibleFilters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`btn-touch px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeFilter === filter.id
                  ? 'bg-orange-600 text-white'
                  : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-white/20'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

      {/* Empty state */}
      {!hasProjects && (
        <div className="reveal reveal-delay-100 py-20 text-center">
          <p className="text-gray-400">No projects in this category yet.</p>
        </div>
      )}

      {/* AI Full-Stack Web Development */}
      {sectionProjects('ai-full-stack').length > 0 && (
        <div className="reveal reveal-delay-100 mb-16">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-8">
            {getSection('ai-full-stack')}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {sectionProjects('ai-full-stack').map((proj) => (
              <article
                id={proj.id}
                key={proj.id}
                className="project-card reveal relative p-6 rounded-lg border border-white/10 bg-black/20 hover:border-white/20 transition-colors flex flex-col"
              >
                {proj.image && (
                  <img
                    src={proj.image}
                    alt={proj.name}
                    className="w-full h-48 object-cover rounded-lg mb-4 shadow-lg"
                    loading="lazy"
                  />
                )}
                <h3 className="text-lg font-bold text-white mb-2">{proj.name}</h3>
                <p className="text-sm text-gray-400 mb-4 line-clamp-3">
                  {proj.description}
                </p>
                <div className="mb-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                    Problem
                  </p>
                  <p className="text-sm text-gray-300 mb-3 line-clamp-2">
                    {proj.problem}
                  </p>
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                    Solution
                  </p>
                  <p className="text-sm text-gray-300 line-clamp-2">{proj.solution}</p>
                </div>
                <div className="flex-wrap gap-2 mb-4">
                  {proj.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md text-xs font-medium border border-white/10 bg-white/5 text-amber-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex gap-3">
                  {proj.liveLink && (
                    <a
                      href={proj.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-md bg-white text-black text-sm font-medium hover:bg-orange-600 hover:text-white transition-colors"
                    >
                      Live
                    </a>
                  )}
                  {proj.repoLink && (
                    <a
                      href={proj.repoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-md border border-white/10 text-sm font-medium text-gray-300 hover:text-white hover:border-white/20 transition-colors"
                    >
                      Repo
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* UI/UX Design & Front-end Systems */}
      {sectionProjects('ui-ux-frontend').length > 0 && (
        <div className="reveal reveal-delay-100 mb-16">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-8">
            {getSection('ui-ux-frontend')}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {sectionProjects('ui-ux-frontend').map((proj) => (
              <article
                id={proj.id}
                key={proj.id}
                className="project-card reveal relative p-6 rounded-lg border border-white/10 bg-black/20 hover:border-white/20 transition-colors flex flex-col"
              >
                {proj.image && (
                  <img
                    src={proj.image}
                    alt={proj.name}
                    className="w-full h-48 object-cover rounded-lg mb-4 shadow-lg"
                    loading="lazy"
                  />
                )}
                <h3 className="text-lg font-bold text-white mb-2">{proj.name}</h3>
                <p className="text-sm text-gray-400 mb-4 line-clamp-3">
                  {proj.description}
                </p>
                <div className="mb-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                    Problem
                  </p>
                  <p className="text-sm text-gray-300 mb-3 line-clamp-2">
                    {proj.problem}
                  </p>
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                    Solution
                  </p>
                  <p className="text-sm text-gray-300 line-clamp-2">{proj.solution}</p>
                </div>
                <div className="flex-wrap gap-2 mb-4">
                  {proj.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md text-xs font-medium border border-white/10 bg-white/5 text-amber-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex gap-3">
                  {proj.liveLink && (
                    <a
                      href={proj.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-md bg-white text-black text-sm font-medium hover:bg-orange-600 hover:text-white transition-colors"
                    >
                      Live
                    </a>
                  )}
                  {proj.repoLink && (
                    <a
                      href={proj.repoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-md border border-white/10 text-sm font-medium text-gray-300 hover:text-white hover:border-white/20 transition-colors"
                    >
                      Repo
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* AI Video Making & Prompt Engineering — hidden when empty */}
      {hasAiVideoProjects && sectionProjects('ai-video').length > 0 && (
        <div className="reveal reveal-delay-100 mb-16">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-8">
            {getSection('ai-video')}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {sectionProjects('ai-video').map((proj) => (
              <article
                key={proj.id}
                className="project-card reveal relative p-6 rounded-lg border border-white/10 bg-black/20 hover:border-white/20 transition-colors flex flex-col"
              >
                {proj.image && (
                  <img
                    src={proj.image}
                    alt={proj.name}
                    className="w-full h-48 object-cover rounded-lg mb-4 shadow-lg"
                    loading="lazy"
                  />
                )}
                <h3 className="text-lg font-bold text-white mb-2">{proj.name}</h3>
                <p className="text-sm text-gray-400 mb-4 line-clamp-3">
                  {proj.description}
                </p>
                <div className="flex-wrap gap-2 mb-4">
                  {proj.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md text-xs font-medium border border-white/10 bg-white/5 text-amber-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex gap-3">
                  {proj.liveLink && (
                    <a
                      href={proj.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-md bg-white text-black text-sm font-medium hover:bg-orange-600 hover:text-white transition-colors"
                    >
                      Live
                    </a>
                  )}
                  {proj.repoLink && (
                    <a
                      href={proj.repoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-md border border-white/10 text-sm font-medium text-gray-300 hover:text-white hover:border-white/20 transition-colors"
                    >
                      Repo
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      <div className={hairline} />
      <div className="mt-8 flex items-center gap-2 text-xs text-gray-500 reveal reveal-delay-400">
        <span>Coming next: case studies.</span>
      </div>
      </div>
    </section>
  )
}
