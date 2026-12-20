// Grouped technical skills shown across the portfolio.
// How to edit:
// - Add or remove groups in the `skillGroups` array.
// - Each item has a `name` (required) and an optional `icon` key
//   that you can map to lucide-react icons or custom SVGs later.

export const skillGroups = [
  {
    id: 'frontend',
    category: 'Frontend',
    items: [
      { name: 'HTML', icon: 'code' },
      { name: 'CSS', icon: 'palette' },
      { name: 'JavaScript', icon: 'braces' },
      { name: 'Bootstrap', icon: 'layout' },
      { name: 'Tailwind CSS', icon: 'wind' },
      { name: 'React.js', icon: 'atom' },
    ],
  },
  {
    id: 'backend',
    category: 'Backend',
    items: [
      { name: 'Node.js', icon: 'server' },
      { name: 'Express.js', icon: 'route' },
    ],
  },
  {
    id: 'database',
    category: 'Database',
    items: [{ name: 'MongoDB', icon: 'database' }],
  },
  {
    id: 'other',
    category: 'Other',
    items: [
      { name: 'Git', icon: 'git-branch' },
      // TODO: Add more confirmed tools/skills here (e.g., { name: 'Tool Name', icon: '' }).
    ],
  },
];
