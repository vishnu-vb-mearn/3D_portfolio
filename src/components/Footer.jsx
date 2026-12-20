import { ArrowUp } from 'lucide-react';
import { profile } from '../data/profile';

// Helper to ignore placeholder strings that start with "TODO".
function isConfiguredUrl(value) {
  return Boolean(value) && !String(value).trim().toUpperCase().startsWith('TODO');
}

// Inline brand icons because lucide-react v1.x removed deprecated brand icons.
function LinkedInIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const linkedinUrl = profile.links?.linkedin;
  const githubUrl = profile.links?.github;

  const socialItems = [
    {
      id: 'linkedin',
      href: linkedinUrl,
      Icon: LinkedInIcon,
      configuredLabel: `Visit ${profile.name} on LinkedIn (opens in a new tab)`,
    },
    {
      id: 'github',
      href: githubUrl,
      Icon: GitHubIcon,
      configuredLabel: `Visit ${profile.name} on GitHub (opens in a new tab)`,
    },
  ].filter((item) => isConfiguredUrl(item.href));

  function handleBackToTop(event) {
    event.preventDefault();
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  }

  return (
    <footer className="w-full border-t border-white/10 bg-space-950/80 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-4 py-8 text-center sm:flex-row sm:justify-between sm:px-6 sm:text-left lg:px-8">
        {/* Copyright */}
        <p className="text-sm text-ink-muted">
          © {year} <span className="font-medium text-ink-primary">{profile.name}</span>. All rights reserved.
        </p>

        {/* Social links + Back to top */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {socialItems.map(({ id, href, Icon, configuredLabel }) => (
            <a
              key={id}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={configuredLabel}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-white/15 bg-space-900/70 text-ink-secondary transition-colors hover:border-cyan-glow/60 hover:text-cyan-soft"
            >
              <Icon />
            </a>
          ))}

          <a
            href="#top"
            onClick={handleBackToTop}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/15 bg-space-900/70 px-4 text-sm font-medium text-ink-primary transition-colors hover:border-cyan-glow/60 hover:text-cyan-soft whitespace-nowrap"
          >
            <ArrowUp size={16} aria-hidden="true" />
            <span>Back to top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
