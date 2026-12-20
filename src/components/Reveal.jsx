import { useRef } from 'react';
import { useReveal } from '../hooks/useReveal';

// Reusable wrapper component for single blocks or custom groups.
// For section grids, use the `useReveal(sectionRef)` hook directly so you
// don't add extra wrapper divs inside CSS grid layouts.
function Reveal({ as: Tag = 'div', type = 'card', className = '', children }) {
  const wrapperRef = useRef(null);
  useReveal(wrapperRef);

  return (
    <Tag ref={wrapperRef} className={className}>
      <div data-reveal={type}>{children}</div>
    </Tag>
  );
}

export default Reveal;
