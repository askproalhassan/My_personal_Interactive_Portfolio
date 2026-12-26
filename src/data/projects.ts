// src/data/projects.ts
// Project data for the /projects page.
// Add or remove entries here. The AI Video section and its filter hide
// automatically when no AI Video projects exist.

export interface Project {
  id: string
  name: string
  section: 'ai-full-stack' | 'ui-ux-frontend' | 'ai-video'
  description: string
  problem: string
  solution: string
  tech: string[]
  image?: string
  liveLink?: string
  repoLink?: string
}

export const projects: Project[] = [
  {
    id: 'online-voting-system',
    name: 'Online Voting System',
    section: 'ai-full-stack',
    description:
      'A web-based voting system where users can cast votes online and view results through a clean, responsive interface.',
    problem:
      'Manual voting processes are slow, error-prone, and lack transparency for participants.',
    solution:
      'A digital voting platform with secure authentication, real-time result tracking, and an auditable interface.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    image: '/assets/projects/voting.png',
    liveLink: undefined, // Not yet deployed
    repoLink: undefined,
  },
  {
    id: 'travel-tour-booking',
    name: 'Travel and Tour Booking Website',
    section: 'ui-ux-frontend',
    description:
      'A travel and tour website where visitors can explore destinations and book trips online, with a responsive, user-friendly design.',
    problem:
      'Planning trips across multiple destinations is fragmented across different booking sites.',
    solution:
      'A single responsive platform to explore destinations and book trips online in one place.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: '/assets/projects/travel.png',
    liveLink: 'https://askproalhassan.github.io/Travel/',
    repoLink: undefined,
  },
  {
    id: 'personal-portfolio',
    name: 'Personal Portfolio Website',
    section: 'ui-ux-frontend',
    description:
      'A personal portfolio presenting background and skills in a clean, easy-to-navigate layout.',
    problem:
      'Professionals need a clean, navigable way to present their background and skills.',
    solution:
      'A personal portfolio website with clear sections for work, skills, and contact.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: '/assets/projects/portfolio.png',
    liveLink: 'https://askproalhassan.github.io/Portfolio/',
    repoLink: undefined,
  },
  // AI Video section is intentionally empty — section and filter hide automatically.
]

// Filter options (AI Video filter hides automatically when no AI Video projects)
export const projectFilters = [
  { id: 'all', label: 'All' },
  { id: 'ai-full-stack', label: 'AI Full-Stack' },
  { id: 'ui-ux-frontend', label: 'UI/UX & Frontend' },
  { id: 'ai-video', label: 'AI Video' },
] as const

// Section display config
export const projectSections = [
  {
    id: 'ai-full-stack',
    title: 'AI Full-Stack Web Development',
  },
  {
    id: 'ui-ux-frontend',
    title: 'UI/UX Design & Front-end Systems',
  },
  {
    id: 'ai-video',
    title: 'AI Video Making & Prompt Engineering',
  },
] as const
