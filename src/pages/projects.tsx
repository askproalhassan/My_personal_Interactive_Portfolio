// src/pages/projects.tsx
// Projects page — dark canvas with warm amber accents.
// Matches Home page style: direct-on-background, no heavy glassmorphism.
// All project details are placeholders — fill in siteConfig.ts or edit here.

import { container, section, heading, subheading, hairline } from '@/components/ui'

// EDIT: replace these placeholder entries with your real projects.
// Each item: name, one-line description, tools, link (can be '[YOUR_PROJECT_LINK]').
const projects = [
  {
    name: '[YOUR_PROJECT_NAME]',
    description: '[One-line project description]',
    tools: '[Tools used]',
    link: '[YOUR_PROJECT_LINK]',
  },
  {
    name: '[YOUR_PROJECT_NAME]',
    description: '[One-line project description]',
    tools: '[Tools used]',
    link: '[YOUR_PROJECT_LINK]',
  },
  {
    name: '[YOUR_PROJECT_NAME]',
    description: '[One-line project description]',
    tools: '[Tools used]',
    link: '[YOUR_PROJECT_LINK]',
  },
]

const linkConfigured = (url: string) => !url.startsWith('[YOUR_') && !url.endsWith(']')

export const Projects = () => {
  return (
    <div className={`${section} ${container}`}>
      <h2 className={heading('text-amber-400 mb-6')}>Projects</h2>
      <p className={`${subheading()} mb-8`}>
        Select project work will appear here. Add your projects in src/pages/projects.tsx.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <article
            key={i}
            className="relative p-6 rounded-md border border-white/10 bg-white/5 hover:border-white/20 transition-colors"
          >
            <div className="absolute inset-0 rounded-md border border-white/5 pointer-events-none" />
            <h3 className="text-lg font-bold text-white mb-2">{project.name}</h3>
            <p className="text-sm text-gray-300 mb-4 line-clamp-2">{project.description}</p>
            <p className="text-xs text-amber-400 mb-4">{project.tools}</p>
            {linkConfigured(project.link) ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-white hover:text-amber-400 transition-colors"
              >
                View project <span aria-hidden="true">→</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                Add project link in src/pages/projects.tsx
              </span>
            )}
          </article>
        ))}
      </div>

      <div className={hairline} />

      <div className="mt-8 flex items-center gap-2 text-xs text-gray-500">
        <span>Coming next: case studies.</span>
      </div>
    </div>
  )
}
