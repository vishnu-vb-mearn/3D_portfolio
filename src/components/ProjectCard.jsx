import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Sparkles } from 'lucide-react';

// Return true only when a value is present and not a "TODO" placeholder.
function isConfigured(value) {
  return Boolean(value) && !String(value).trim().toUpperCase().startsWith('TODO');
}

// Check whether the user has a fine pointer (mouse) and allows motion.
function canUsePointerTilt() {
  if (typeof window === 'undefined') return false;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return finePointer && !reducedMotion;
}

// Rotating cosmic placeholder gradients when a project screenshot is still TODO.
const PLACEHOLDER_GRADIENTS = {
  featured:
    'bg-[radial-gradient(circle_at_22%_24%,rgba(34,211,238,0.28),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(139,92,246,0.32),transparent_55%),linear-gradient(135deg,#070d1f_0%,#0c142c_60%,#131838_100%)]',
  compact:
    'bg-[radial-gradient(circle_at_78%_20%,rgba(139,92,246,0.26),transparent_55%),radial-gradient(circle_at_18%_82%,rgba(245,196,81,0.16),transparent_55%),linear-gradient(135deg,#070d1f_0%,#0c142c_100%)]',
};

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

function ProjectCard({ project, variant = 'featured', headingLevel = 3 }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const isFeatured = variant === 'featured';
  const TitleTag = headingLevel === 4 ? 'h4' : 'h3';
  const hasImage = isConfigured(project.image);
  const hasLiveUrl = isConfigured(project.liveUrl);
  const hasRepoUrl = isConfigured(project.repoUrl);
  const techList = Array.isArray(project.tech) ? project.tech : [];

  function handlePointerMove(event) {
    if (!canUsePointerTilt() || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    // Subtle max +/- 3.5deg tilt so text stays crisp and comfortable to read.
    setTilt({
      rotateX: (0.5 - y) * 7,
      rotateY: (x - 0.5) * 7,
    });
  }

  function handlePointerLeave() {
    setTilt({ rotateX: 0, rotateY: 0 });
  }

  const isTilted = tilt.rotateX !== 0 || tilt.rotateY !== 0;

  return (
    <article
      ref={cardRef}
      data-reveal="card"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        isTilted
          ? {
              transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateY(-4px)`,
            }
          : undefined
      }
      className={[
        'glass-panel group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl transition-all duration-200',
        'motion-safe:hover:-translate-y-1 motion-safe:focus-within:-translate-y-1 focus-within:ring-2 focus-within:ring-cyan-glow focus-within:ring-offset-2 focus-within:ring-offset-space-950',
        isFeatured ? 'glow-cyan' : 'hover:glow-purple',
      ].join(' ')}
    >
      {/* Fixed aspect-ratio media frame to prevent layout shift */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-white/10">
        {hasImage ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            width="640"
            height="360"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
          />
        ) : (
          <div
            aria-hidden="true"
            className={[
              'flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center',
              PLACEHOLDER_GRADIENTS[variant] ?? PLACEHOLDER_GRADIENTS.featured,
            ].join(' ')}
          >
            <span className="font-display text-xl font-bold tracking-tight text-ink-primary/90 sm:text-2xl">
              {project.title}
            </span>
            <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-cyan-soft/80">
              Preview Coming Soon
            </span>
          </div>
        )}

        {isFeatured && (
          <span className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-gold-star/40 bg-space-950/80 px-3 py-1 text-xs font-semibold text-gold-star backdrop-blur-md">
            <Sparkles size={12} aria-hidden="true" />
            <span>Featured</span>
          </span>
        )}
      </div>

      {/* Card body */}
      <div
        className={[
          'flex flex-1 flex-col justify-between gap-5',
          isFeatured ? 'p-6 sm:p-7' : 'p-5',
        ].join(' ')}
      >
        <div className="space-y-3">
          {/* Stretched link makes the entire card clickable without nesting <a> tags */}
          <TitleTag
            className={[
              'font-display font-semibold text-ink-primary break-words',
              isFeatured ? 'heading-card' : 'text-lg leading-snug',
            ].join(' ')}
          >
            <Link
              to={`/projects/${project.slug}`}
              className="rounded-sm transition-colors after:absolute after:inset-0 hover:text-cyan-soft focus-visible:text-cyan-soft focus-visible:outline-none"
            >
              {project.title}
            </Link>
          </TitleTag>

          <p
            className={[
              'leading-relaxed text-ink-secondary break-words',
              isFeatured ? 'text-sm sm:text-[0.9375rem]' : 'text-sm',
            ].join(' ')}
          >
            {project.description}
          </p>

          {techList.length > 0 && (
            <ul className="flex flex-wrap gap-2 pt-1" aria-label="Technologies used">
              {techList.map((item) => {
                const isTodo = !isConfigured(item);
                return (
                  <li
                    key={item}
                    className={[
                      'rounded-md px-2.5 py-1 text-xs break-words',
                      isTodo
                        ? 'border border-dashed border-white/15 bg-space-900/40 text-ink-muted'
                        : 'border border-white/10 bg-space-900/80 text-ink-primary',
                    ].join(' ')}
                  >
                    {item}
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer row: optional Live/GitHub links (z-10 sits above stretched card link) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <div className="relative z-10 flex flex-wrap gap-2">
            {hasLiveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live demo for ${project.title} (opens in a new tab)`}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-cyan-glow px-3.5 text-xs font-semibold text-space-950 transition-colors hover:bg-cyan-soft"
              >
                <ExternalLink size={14} aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
            {hasRepoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View GitHub repository for ${project.title} (opens in a new tab)`}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-white/20 bg-space-900/80 px-3.5 text-xs font-medium text-ink-primary transition-colors hover:border-cyan-glow/60 hover:text-cyan-soft"
              >
                <GitHubIcon />
                <span>GitHub</span>
              </a>
            )}
          </div>

          <span
            aria-hidden="true"
            className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-cyan-soft"
          >
            <span>Details</span>
            <ArrowRight
              size={14}
              className="transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
