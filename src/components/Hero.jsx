import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { useMediaQuery } from '../hooks/useIsMobile';
import HeroBackground from './HeroBackground';
import SceneErrorBoundary from './three/SceneErrorBoundary';

// Lazy-load the 3D scene so hero text and CSS fallback paint first.
const HeroScene = lazy(() => import('./three/HeroScene'));

// Safely detect WebGL availability without throwing in restricted browsers.
function checkWebGLSupport() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    const context =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    return Boolean(context);
  } catch {
    return false;
  }
}

// Scroll smoothly to a section ID unless the user prefers reduced motion.
function scrollToSection(event, sectionId) {
  const target = document.getElementById(sectionId);
  if (!target) return;

  event.preventDefault();
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.history.replaceState(null, '', `/#${sectionId}`);
  target.scrollIntoView({
    behavior: prefersReduced ? 'auto' : 'smooth',
    block: 'start',
  });
}

function Hero() {
  const sectionRef = useRef(null);
  const isVerySmall = useMediaQuery('(max-width: 479px)');
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [hasWebGL] = useState(() => checkWebGLSupport());
  const [contextLost, setContextLost] = useState(false);

  // Track whether the hero section is visible and whether the browser tab is active.
  const [isInView, setIsInView] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : !document.hidden,
  );

  const shouldRender3D =
    hasWebGL && !contextLost && !isVerySmall && !prefersReducedMotion;
  const isSceneActive = shouldRender3D && isInView && isTabVisible;

  // Pause 3D rendering when the hero scrolls off-screen.
  useEffect(() => {
    if (!shouldRender3D || !sectionRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [shouldRender3D]);

  // Pause 3D rendering when the browser tab is hidden.
  useEffect(() => {
    if (!shouldRender3D) return;

    function handleVisibilityChange() {
      setIsTabVisible(!document.hidden);
    }

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [shouldRender3D]);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-name"
      className="relative isolate flex min-h-[calc(100dvh-4.3125rem)] w-full items-center justify-center overflow-x-clip px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8"
    >
      {/* CSS-only starfield & glow layer (also serves as the 3D fallback) */}
      <HeroBackground />

      {/* Lazy-loaded Three.js background scene (skipped on very small screens,
          reduced motion, missing WebGL, or lost context) */}
      {shouldRender3D && (
        <SceneErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <HeroScene
              isActive={isSceneActive}
              onContextLost={() => setContextLost(true)}
            />
          </Suspense>
        </SceneErrorBoundary>
      )}

      <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        {/* Availability badge with subtle glowing dot */}
        <p className="hero-fade-up inline-flex items-center gap-2.5 rounded-full border border-cyan-glow/30 bg-space-900/70 px-4 py-1.5 text-xs font-medium text-cyan-soft backdrop-blur-md sm:text-sm">
          <span
            aria-hidden="true"
            className="status-dot-pulse h-2.5 w-2.5 rounded-full bg-cyan-glow"
          />
          <span>Open to opportunities</span>
        </p>

        {/* Small greeting label */}
        <p className="hero-fade-up hero-delay-1 mt-7 text-sm font-semibold uppercase tracking-[0.22em] text-purple-soft sm:text-base">
          Hello, I&apos;m
        </p>

        {/* Main display name scaled fluidly with clamp() via .heading-hero */}
        <h1
          id="hero-name"
          className="heading-hero hero-fade-up hero-delay-2 mt-3 font-display font-bold tracking-tight text-ink-primary"
        >
          {profile.name}
        </h1>

        {/* Headline from profile.js */}
        <p className="hero-fade-up hero-delay-2 mt-4 max-w-2xl text-lg font-medium text-cyan-soft sm:text-xl">
          {profile.headline}
        </p>

        {/* Short summary from profile.js */}
        <p className="hero-fade-up hero-delay-3 mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
          {profile.summary}
        </p>

        {/* CTA buttons: stacked on mobile, side-by-side from sm breakpoint */}
        <div className="hero-fade-up hero-delay-4 mt-9 flex w-full max-w-md flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:justify-center sm:gap-4">
          <a
            href="/#projects"
            onClick={(event) => scrollToSection(event, 'projects')}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-cyan-glow px-6 py-3 text-sm font-semibold text-space-950 transition-colors hover:bg-cyan-soft sm:w-auto"
          >
            <span>View Projects</span>
            <ArrowRight size={18} aria-hidden="true" />
          </a>

          <a
            href="/#contact"
            onClick={(event) => scrollToSection(event, 'contact')}
            className="glass-panel inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-6 py-3 text-sm font-medium text-ink-primary transition-colors hover:border-cyan-glow/60 hover:text-cyan-soft sm:w-auto"
          >
            <Mail size={18} aria-hidden="true" />
            <span>Contact Me</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
