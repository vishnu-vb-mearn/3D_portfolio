// Central content file for the portfolio.
// Replace every "TODO:" placeholder with your real details — components read from here.

export const siteInfo = {
  name: 'Vishnu V B',
  monogram: 'VB',
  role: 'TODO: Add your title (e.g., Full-Stack Developer)',
  tagline:
    'TODO: Write a concise 1–2 sentence introduction about what you build and the problems you solve.',
  location: 'TODO: City, Country',
  availability: 'TODO: Add availability status (e.g., Open to opportunities)',
  email: 'TODO: your-email@example.com',
  resumeUrl: '#todo-resume-link',
};

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const heroData = {
  eyebrow: 'TODO: Welcome label (e.g., Developer Portfolio)',
  headline: 'Vishnu V B',
  subheadline:
    'TODO: Replace with a short pitch describing your focus, stack, and craft.',
  primaryCta: { label: 'View Projects', to: '/projects' },
  secondaryCta: { label: 'Get in Touch', to: '/contact' },
  // Quick highlight items shown inside the hero glass panel
  highlights: [
    { label: 'Focus', value: 'TODO: Primary focus area' },
    { label: 'Location', value: 'TODO: City, Country' },
    { label: 'Status', value: 'TODO: Open / Available / Building' },
  ],
};

export const projectCategories = ['All', 'Frontend', 'Full-Stack', '3D / Creative'];

export const projects = [
  {
    id: 'project-1',
    title: 'TODO: Project One Title',
    category: 'Full-Stack',
    featured: true,
    accent: 'cyan',
    year: 'TODO: Year',
    summary:
      'TODO: Write a short 2-sentence summary explaining what this project does and the problem it solves.',
    tech: ['TODO: Tech 1', 'TODO: Tech 2', 'TODO: Tech 3'],
    liveUrl: '', // TODO: Add live demo URL
    repoUrl: '', // TODO: Add GitHub repository URL
  },
  {
    id: 'project-2',
    title: 'TODO: Project Two Title',
    category: 'Frontend',
    featured: true,
    accent: 'purple',
    year: 'TODO: Year',
    summary:
      'TODO: Describe key features, design goals, or measurable outcomes for this project.',
    tech: ['TODO: Tech 1', 'TODO: Tech 2', 'TODO: Tech 3'],
    liveUrl: '', // TODO: Add live demo URL
    repoUrl: '', // TODO: Add GitHub repository URL
  },
  {
    id: 'project-3',
    title: 'TODO: Project Three Title',
    category: '3D / Creative',
    featured: true,
    accent: 'gold',
    year: 'TODO: Year',
    summary:
      'TODO: Add details about an interactive, experimental, or visual project you built.',
    tech: ['TODO: Tech 1', 'TODO: Tech 2', 'TODO: Tech 3'],
    liveUrl: '', // TODO: Add live demo URL
    repoUrl: '', // TODO: Add GitHub repository URL
  },
];

export const skillGroups = [
  {
    id: 'frontend',
    title: 'Frontend',
    accent: 'cyan',
    description: 'TODO: Briefly describe your frontend experience.',
    items: ['TODO: Skill 1', 'TODO: Skill 2', 'TODO: Skill 3', 'TODO: Skill 4'],
  },
  {
    id: 'backend',
    title: 'Backend & Data',
    accent: 'purple',
    description: 'TODO: Briefly describe your backend or database experience.',
    items: ['TODO: Skill 1', 'TODO: Skill 2', 'TODO: Skill 3', 'TODO: Skill 4'],
  },
  {
    id: 'tools',
    title: 'Tools & Creative',
    accent: 'gold',
    description: 'TODO: List workflows, DevOps, design, or 3D tools you use.',
    items: ['TODO: Tool 1', 'TODO: Tool 2', 'TODO: Tool 3', 'TODO: Tool 4'],
  },
];

export const aboutData = {
  intro: [
    'TODO: Write paragraph 1 about your background, how you got into software development, and what excites you most.',
    'TODO: Write paragraph 2 about how you approach building products, collaborating with teams, or learning new technologies.',
  ],
  experience: [
    {
      id: 'exp-1',
      role: 'TODO: Role or Degree Title',
      organization: 'TODO: Company or Institution Name',
      period: 'TODO: Start – End',
      summary: 'TODO: Summarize key responsibilities, achievements, or coursework.',
    },
    {
      id: 'exp-2',
      role: 'TODO: Previous Role or Milestone',
      organization: 'TODO: Company or Institution Name',
      period: 'TODO: Start – End',
      summary: 'TODO: Add another experience or education entry (or remove if not needed).',
    },
  ],
};

export const socialLinks = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'TODO: @your-github',
    href: '', // TODO: https://github.com/your-username
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'TODO: /in/your-linkedin',
    href: '', // TODO: https://linkedin.com/in/your-handle
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'TODO: your-email@example.com',
    href: '', // TODO: mailto:your-email@example.com
  },
];
