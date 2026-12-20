import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

// Register GSAP plugins once at module load.
gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Reusable scroll-reveal hook using useGSAP, ScrollTrigger, and gsap.matchMedia().
 *
 * Inside the element attached to `scopeRef`:
 * - Add `data-reveal="heading"` on section headings
 * - Add `data-reveal="card"` on cards or content blocks (staggered together)
 *
 * Animations are simpler on mobile and fully disabled when prefers-reduced-motion is set.
 * Content remains visible if JS animations fail or are skipped.
 */
export function useReveal(scopeRef) {
  useGSAP(
    () => {
      const container = scopeRef?.current;
      if (!container) return;

      const headings = container.querySelectorAll('[data-reveal="heading"]');
      const cards = container.querySelectorAll('[data-reveal="card"]');
      if (headings.length === 0 && cards.length === 0) return;

      let mm;

      try {
        mm = gsap.matchMedia();

        // Mobile: shorter slide and faster timing, zero heavy motion.
        mm.add(
          '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
          () => {
            if (headings.length > 0) {
              gsap.from(headings, {
                opacity: 0,
                y: 14,
                duration: 0.45,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: container,
                  start: 'top 92%',
                  once: true,
                },
              });
            }

            if (cards.length > 0) {
              gsap.from(cards, {
                opacity: 0,
                y: 16,
                duration: 0.45,
                stagger: 0.05,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: cards[0],
                  start: 'top 92%',
                  once: true,
                },
              });
            }
          },
        );

        // Tablet & Desktop: smooth staggered fade-up entrance.
        mm.add(
          '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
          () => {
            if (headings.length > 0) {
              gsap.from(headings, {
                opacity: 0,
                y: 22,
                duration: 0.6,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: container,
                  start: 'top 86%',
                  once: true,
                },
              });
            }

            if (cards.length > 0) {
              gsap.from(cards, {
                opacity: 0,
                y: 28,
                duration: 0.65,
                stagger: 0.08,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: cards[0],
                  start: 'top 88%',
                  once: true,
                },
              });
            }
          },
        );

        // Reduced motion: intentionally do nothing so elements stay at opacity: 1.
        mm.add('(prefers-reduced-motion: reduce)', () => {});
      } catch (error) {
        console.error('Reveal animation failed; keeping content visible:', error);
        gsap.set([...headings, ...cards], { clearProps: 'transform,opacity' });
      }

      return () => {
        mm?.revert();
      };
    },
    { scope: scopeRef },
  );
}

/**
 * Call once at the page level (e.g., Home.jsx) so ScrollTrigger recalculates
 * start/end positions after web fonts and lazy images finish loading.
 */
export function useScrollTriggerRefresh() {
  useEffect(() => {
    let rafId = null;

    function scheduleRefresh() {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        rafId = null;
      });
    }

    // Refresh after custom fonts (Space Grotesk / Inter) finish loading.
    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) scheduleRefresh();
      });
    }

    // Refresh after full page load (images, stylesheets, etc.).
    window.addEventListener('load', scheduleRefresh);

    // Refresh whenever a lazy-loaded image finishes loading.
    function handleImageEvent(event) {
      if (event.target?.tagName === 'IMG') {
        scheduleRefresh();
      }
    }

    document.addEventListener('load', handleImageEvent, true);
    document.addEventListener('error', handleImageEvent, true);

    return () => {
      cancelled = true;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('load', scheduleRefresh);
      document.removeEventListener('load', handleImageEvent, true);
      document.removeEventListener('error', handleImageEvent, true);
    };
  }, []);
}
