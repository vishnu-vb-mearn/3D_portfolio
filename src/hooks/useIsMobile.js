import { useSyncExternalStore } from 'react';

// Subscribe to a CSS media query safely without causing extra effect setState calls.
export function useMediaQuery(query) {
  function subscribe(callback) {
    if (typeof window === 'undefined') return () => {};
    const mediaQuery = window.matchMedia(query);
    mediaQuery.addEventListener('change', callback);
    return () => mediaQuery.removeEventListener('change', callback);
  }

  function getSnapshot() {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  }

  function getServerSnapshot() {
    return false;
  }

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

// Returns true when the viewport width is below the given breakpoint (default 768px).
export function useIsMobile(breakpoint = 768) {
  return useMediaQuery(`(max-width: ${breakpoint - 1}px)`);
}
