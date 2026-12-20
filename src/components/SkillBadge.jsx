import {
  Atom,
  Braces,
  Code,
  Database,
  GitBranch,
  LayoutGrid,
  Palette,
  Route,
  Server,
  Wind,
} from 'lucide-react';

// Maps optional icon keys from src/data/skills.js to lucide-react components.
const ICON_MAP = {
  code: Code,
  palette: Palette,
  braces: Braces,
  layout: LayoutGrid,
  wind: Wind,
  atom: Atom,
  server: Server,
  route: Route,
  database: Database,
  'git-branch': GitBranch,
};

// Accent styles for hover and keyboard focus glows.
const ACCENT_STYLES = {
  cyan: {
    badge:
      'hover:border-cyan-glow/60 hover:bg-cyan-glow/10 hover:shadow-[0_0_20px_-6px_rgba(34,211,238,0.65)] focus-visible:border-cyan-glow/70 focus-visible:bg-cyan-glow/10 focus-visible:shadow-[0_0_20px_-6px_rgba(34,211,238,0.75)]',
    icon: 'text-cyan-soft',
  },
  purple: {
    badge:
      'hover:border-purple-nebula/60 hover:bg-purple-nebula/15 hover:shadow-[0_0_20px_-6px_rgba(139,92,246,0.65)] focus-visible:border-purple-nebula/70 focus-visible:bg-purple-nebula/15 focus-visible:shadow-[0_0_20px_-6px_rgba(139,92,246,0.75)]',
    icon: 'text-purple-soft',
  },
  gold: {
    badge:
      'hover:border-gold-star/60 hover:bg-gold-star/12 hover:shadow-[0_0_20px_-6px_rgba(245,196,81,0.6)] focus-visible:border-gold-star/70 focus-visible:bg-gold-star/12 focus-visible:shadow-[0_0_20px_-6px_rgba(245,196,81,0.7)]',
    icon: 'text-gold-star',
  },
};

function SkillBadge({ name, icon, accent = 'cyan' }) {
  const Icon = icon ? ICON_MAP[icon] : null;
  const trimmedName = String(name ?? '').trim();
  const isTodo = !trimmedName || trimmedName.toUpperCase().startsWith('TODO');
  const styles = ACCENT_STYLES[accent] ?? ACCENT_STYLES.cyan;

  // Hide empty or unconfirmed TODO entries so no placeholder text reaches visitors.
  if (isTodo) {
    return null;
  }

  return (
    <li className="max-w-full min-w-0">
      <span
        tabIndex={0}
        className={[
          'inline-flex min-h-11 max-w-full min-w-0 items-center gap-2 rounded-xl border border-white/12 bg-space-900/80 px-3.5 py-2 text-sm font-medium text-ink-primary transition-all duration-200',
          styles.badge,
        ].join(' ')}
      >
        {Icon && <Icon size={16} aria-hidden="true" className={`shrink-0 ${styles.icon}`} />}
        <span className="min-w-0 [overflow-wrap:anywhere]">{name}</span>
      </span>
    </li>
  );
}

export default SkillBadge;
