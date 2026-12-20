import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import GlassCard from '../components/GlassCard';

function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="flex min-h-[65dvh] w-full items-center justify-center px-4 py-16 sm:px-6 lg:px-8"
    >
      <GlassCard glow="purple" className="mx-auto w-full max-w-xl space-y-5 text-center sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-purple-soft">
          Error 404
        </p>
        <h1
          id="not-found-heading"
          className="heading-page font-display font-bold text-ink-primary"
        >
          Page Not Found
        </h1>
        <div
          aria-hidden="true"
          className="mx-auto h-px w-16 bg-gradient-to-r from-cyan-glow via-purple-nebula to-transparent"
        />
        <p className="mx-auto max-w-md text-base leading-relaxed text-ink-secondary">
          The page you are looking for doesn&apos;t exist or may have moved.
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-cyan-glow px-6 text-sm font-semibold text-space-950 transition-colors hover:bg-cyan-soft"
          >
            <Home size={16} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </GlassCard>
    </section>
  );
}

export default NotFound;
