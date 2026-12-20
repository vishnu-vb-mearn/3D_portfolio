import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

function Layout({ children }) {
  const { pathname, hash } = useLocation();

  // Scroll to a target #section when navigating with a hash (e.g. /projects/slug -> /#about).
  // Otherwise, reset scroll to the top of the new page.
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = prefersReduced ? 'auto' : 'smooth';

    if (hash) {
      const targetId = hash.slice(1);
      const frame = window.requestAnimationFrame(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior, block: 'start' });
        }
      });
      return () => window.cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return (
    <div id="top" className="relative flex min-h-dvh flex-col overflow-x-clip">
      {/* Keyboard users can jump straight past the header */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Decorative cosmic layers (future Three.js canvas can mount in src/components/three/) */}
      <div className="universe-backdrop" aria-hidden="true" />
      <div className="universe-stars" aria-hidden="true" />

      <Navbar />

      <main id="main-content" tabIndex={-1} className="w-full flex-1 focus:outline-none">
        {children}
      </main>

      <Footer />
    </div>
  );
}

export default Layout;
