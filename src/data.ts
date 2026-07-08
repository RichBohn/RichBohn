export interface Project {
  title: string
  description: string
  tags: string[]
  link: string
}

export interface SkillGroup {
  category: string
  items: string[]
}

export const projects: Project[] = [
  {
    title: 'Realtime Analytics Dashboard',
    description:
      'A streaming analytics dashboard that visualizes millions of events per minute with sub-second latency.',
    tags: ['TypeScript', 'React', 'WebSockets', 'D3'],
    link: 'https://github.com/RichBohn',
  },
  {
    title: 'Distributed Task Scheduler',
    description:
      'Fault-tolerant job scheduler with exactly-once delivery guarantees and horizontal scaling.',
    tags: ['Go', 'Redis', 'gRPC', 'Kubernetes'],
    link: 'https://github.com/RichBohn',
  },
  {
    title: 'Open Source Component Library',
    description:
      'An accessible, themeable React component library used across multiple production apps.',
    tags: ['React', 'Vite', 'Storybook', 'a11y'],
    link: 'https://github.com/RichBohn',
  },
]

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'Go', 'SQL'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Vite', 'CSS', 'Testing Library', 'Accessibility'],
  },
  {
    category: 'Backend & Infra',
    items: ['Node.js', 'PostgreSQL', 'Redis', 'Docker', 'CI/CD'],
  },
]
