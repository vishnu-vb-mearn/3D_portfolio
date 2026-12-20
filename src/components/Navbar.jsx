import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Download, Menu, X } from 'lucide-react';
import { profile } from '../data/profile';

// Section links used for both scroll-spy highlighting and navigation.
const SECTION_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

// Helper to ignore placeholder strings that start with "TODO".
function isConfiguredUrl(value) {
  return Boolean(value) && !String(value).trim().toUpperCase().startsWith('TODO');
}

// Smoothly scroll unless the user prefers reduced motion.
function getScrollBehavior() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return prefersReduced ? 'auto' : 'smooth';
}

function Navbar() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  // Store the route path where the menu was opened so it auto-closes on navigation.
  const [openOnRoute, setOpenOnRoute] = useState(null);
  const menuOpen = openOnRoute === `${location.pathname}${location.hash}`;

  // Track which section is currently visible on the home page.
  const [visibleSection, setVisibleSection] = useState(null);
  const activeSection = isHomePage ? visibleSection : null;

  const menuButtonRef = useRef(null);
  const hasResume = isConfiguredUrl(profile.resumePath);

  function toggleMenu() {
    const currentKey = `${location.pathname}${location.hash}`;
    setOpenOnRoute((prev) => (prev === currentKey ? null : currentKey));
  }

  function closeMenu() {
    setOpenOnRoute(null);
  }

  // Close the mobile menu on Escape and return focus to the toggle button.
  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setOpenOnRoute(null);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  // Observe homepage sections with IntersectionObserver to highlight the active nav link.
  useEffect(() => {
    if (!isHomePage) return;

    const sectionElements = SECTION_LINKS.map((link) =>
      document.getElementById(link.id),
    ).filter(Boolean);

    if (sectionElements.length === 0) return;

    const visibleRatios = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleRatios.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(entry.target.id);
          }
        });

        // Choose the most visible section currently intersecting the reading zone.
        let topId = null;
        let topRatio = 0;

        visibleRatios.forEach((ratio, id) => {
          if (ratio > topRatio) {
            topRatio = ratio;
            topId = id;
          }
        });

        if (topId) {
          setVisibleSection(topId);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    sectionElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [isHomePage]);

  function handleSectionClick(event, sectionId) {
    closeMenu();

    // If already on "/", scroll directly without reloading the route.
    if (isHomePage) {
      const target = document.getElementById(sectionId);
      if (target) {
        event.preventDefault();
        setVisibleSection(sectionId);
        window.history.replaceState(null, '', `/#${sectionId}`);
        target.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
      }
    }
  }

  function handleBrandClick() {
    closeMenu();
    if (isHomePage) {
      window.scrollTo({ top: 0, left: 0, behavior: getScrollBehavior() });
    }
  }

  function renderResumeControl(extraClasses = '') {
    if (!hasResume) return null;

    const baseClasses =
      'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition-colors whitespace-nowrap';

    return (
      <a
        href={profile.resumePath}
        download="Vishnu_V_B_Resume.pdf"
        onClick={closeMenu}
        aria-label={`Download ${profile.name}'s resume as PDF`}
        className={`${baseClasses} bg-cyan-glow text-space-950 hover:bg-cyan-soft ${extraClasses}`}
      >
        <Download size={16} aria-hidden="true" />
        <span>Resume</span>
      </a>
    );
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-space-950/75 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: Brand logo / name */}
        <Link
          to="/"
          onClick={handleBrandClick}
          className="inline-flex min-h-11 min-w-0 items-center gap-2.5 rounded-lg pr-2 font-display text-base font-bold text-ink-primary sm:text-lg"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-glow/40 bg-cyan-glow/10 text-sm font-bold text-cyan-soft"
          >
            VB
          </span>
          <span className="truncate">{profile.name}</span>
        </Link>

        {/* Desktop horizontal navigation (1024px+) */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-2 lg:flex">
          <ul className="flex items-center gap-1">
            {SECTION_LINKS.map((link) => {
              const isActive = activeSection === link.id;

              return (
                <li key={link.id}>
                  <Link
                    to={`/#${link.id}`}
                    onClick={(event) => handleSectionClick(event, link.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={[
                      'inline-flex min-h-11 items-center rounded-lg px-3.5 text-sm font-medium transition-colors whitespace-nowrap',
                      isActive
                        ? 'bg-cyan-glow/15 text-cyan-soft ring-1 ring-inset ring-cyan-glow/40'
                        : 'text-ink-secondary hover:bg-white/5 hover:text-ink-primary',
                    ].join(' ')}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {hasResume && <div className="ml-2">{renderResumeControl()}</div>}
        </nav>

        {/* Mobile / tablet hamburger toggle (minimum 44x44px tap target) */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-space-900/70 text-ink-primary transition-colors hover:border-cyan-glow/50 lg:hidden"
        >
          {menuOpen ? (
            <X size={22} aria-hidden="true" />
          ) : (
            <Menu size={22} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Full-width mobile navigation menu */}
      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="w-full border-t border-white/10 bg-space-900/95 px-4 py-4 backdrop-blur-md sm:px-6 lg:hidden"
        >
          <ul className="mx-auto flex w-full max-w-6xl flex-col gap-2">
            {SECTION_LINKS.map((link) => {
              const isActive = activeSection === link.id;

              return (
                <li key={link.id}>
                  <Link
                    to={`/#${link.id}`}
                    onClick={(event) => handleSectionClick(event, link.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={[
                      'flex min-h-11 w-full items-center rounded-lg px-4 text-base font-medium transition-colors',
                      isActive
                        ? 'bg-cyan-glow/15 text-cyan-soft ring-1 ring-inset ring-cyan-glow/40'
                        : 'text-ink-secondary hover:bg-white/5 hover:text-ink-primary',
                    ].join(' ')}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}

            {hasResume && <li className="pt-2">{renderResumeControl('w-full')}</li>}
          </ul>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
