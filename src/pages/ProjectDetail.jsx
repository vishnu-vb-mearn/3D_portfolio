import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Sparkles } from 'lucide-react';
import { projects } from '../data/projects';
import GlassCard from '../components/GlassCard';
import NotFound from './NotFound';

// Return true only when a value is present and not a "TODO" placeholder.
function isConfigured(value) {
  return Boolean(value) && !String(value).trim().toUpperCase().startsWith('TODO');
}

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  // Show NotFound view if the URL slug doesn't match any project.
  if (!project) {
    return <NotFound />;
  }

  const hasImage = isConfigured(project.image);
  const hasLiveUrl = isConfigured(project.liveUrl);
  const hasRepoUrl = isConfigured(project.repoUrl);
  const techList = Array.isArray(project.tech) ? project.tech : [];

  return (
    <article
      aria-labelledby="project-detail-title"
      className="mx-auto w-full max-w-4xl space-y-8 px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      {/* Back navigation link (returns to #projects on the home route) */}
      <div>
        <Link
          to="/#projects"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-space-900/70 px-4 text-sm font-medium text-ink-secondary transition-colors hover:border-cyan-glow/60 hover:text-cyan-soft"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to projects</span>
        </Link>
      </div>

      {/* Preview image or cosmic placeholder gradient */}
      <div className="glass-panel overflow-hidden rounded-2xl">
        <div className="aspect-video w-full overflow-hidden">
          {hasImage ? (
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              width="1280"
              height="720"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_24%_22%,rgba(34,211,238,0.28),transparent_55%),radial-gradient(circle_at_78%_76%,rgba(139,92,246,0.34),transparent_55%),linear-gradient(135deg,#070d1f_0%,#0c142c_60%,#131838_100%)] px-6 text-center"
            >
              <span className="font-display text-3xl font-bold text-ink-primary sm:text-5xl">
                {project.title}
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-soft/80">
                Preview Coming Soon
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Project details glass card */}
      <GlassCard glow={project.featured ? 'cyan' : 'purple'} className="space-y-6 sm:p-9">
        <header className="space-y-3">
          {project.featured && (
            <p className="inline-flex items-center gap-1.5 rounded-full border border-gold-star/40 bg-gold-star/12 px-3 py-1 text-xs font-semibold text-gold-star">
              <Sparkles size={13} aria-hidden="true" />
              <span>Featured Project</span>
            </p>
          )}

          <h1
            id="project-detail-title"
            className="heading-page font-display font-bold tracking-tight text-ink-primary break-words"
          >
            {project.title}
          </h1>

          <div
            aria-hidden="true"
            className="h-px w-20 bg-gradient-to-r from-cyan-glow via-purple-nebula to-transparent"
          />
        </header>

        <p className="text-base leading-relaxed text-ink-secondary sm:text-lg">
          {project.description}
        </p>

        {/* Tech stack list (shown only when technologies are provided) */}
        {techList.length > 0 && (
          <section aria-labelledby="project-tech-heading" className="space-y-3">
            <h2
              id="project-tech-heading"
              className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-soft"
            >
              Technologies Used
            </h2>
            <ul className="flex flex-wrap gap-2.5">
              {techList.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-white/12 bg-space-900/80 px-3.5 py-2 text-sm font-medium text-ink-primary"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Links (shown only when live or repository URLs are configured) */}
        {(hasLiveUrl || hasRepoUrl) && (
          <section
            aria-label="Project links"
            className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-6"
          >
            {hasLiveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-cyan-glow px-5 text-sm font-semibold text-space-950 transition-colors hover:bg-cyan-soft"
              >
                <ExternalLink size={16} aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
            {hasRepoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/20 bg-space-900/80 px-5 text-sm font-medium text-ink-primary transition-colors hover:border-cyan-glow/60 hover:text-cyan-soft"
              >
                <GitHubIcon />
                <span>GitHub Repository</span>
              </a>
            )}
          </section>
        )}
      </GlassCard>
    </article>
  );
}

export default ProjectDetail;
