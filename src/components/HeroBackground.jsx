// CSS-only cosmic starfield and gradient glow backdrop for the Hero section.
// Doubles as the lightweight fallback when the 3D scene is disabled or loading.
function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
    >
      {/* Midnight navy base with soft cyan, purple, and subtle gold nebula glows */}
      <div className="hero-nebula absolute inset-0" />

      {/* Distant dimmer star layer */}
      <div className="hero-stars-far absolute inset-0 opacity-60" />

      {/* Closer brighter star layer */}
      <div className="hero-stars absolute inset-0 opacity-85" />

      {/* Soft blurred color orbs for extra atmospheric depth */}
      <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-cyan-glow/15 blur-3xl sm:h-96 sm:w-96" />
      <div className="absolute -right-24 top-28 h-72 w-72 rounded-full bg-purple-nebula/20 blur-3xl sm:h-96 sm:w-96" />

      {/* Gentle bottom fade so the hero blends cleanly into the next section */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-space-950 to-transparent" />
    </div>
  );
}

export default HeroBackground;
