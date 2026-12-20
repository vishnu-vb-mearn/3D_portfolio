// Reusable section heading with a small label, fluid title, fine accent line,
// and consistent spacing across all sections.
function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  level = 2,
  align = 'left',
  className = '',
}) {
  const HeadingTag = level === 1 ? 'h1' : 'h2';
  const sizeClass = level === 1 ? 'heading-page' : 'heading-section';
  const isCentered = align === 'center';

  return (
    <header
      data-reveal="heading"
      className={[
        'space-y-3',
        isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl',
        className,
      ].join(' ')}
    >
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-soft">
          {eyebrow}
        </p>
      )}

      <HeadingTag
        id={id}
        className={`${sizeClass} font-display font-bold tracking-tight text-ink-primary`}
      >
        {title}
      </HeadingTag>

      {/* Fine gradient accent line */}
      <div
        aria-hidden="true"
        className={[
          'h-px w-16 bg-gradient-to-r from-cyan-glow via-purple-nebula to-transparent',
          isCentered ? 'mx-auto' : '',
        ].join(' ')}
      />

      {description && (
        <p className="max-w-[65ch] pt-1 text-base leading-relaxed text-ink-secondary">
          {description}
        </p>
      )}
    </header>
  );
}

export default SectionHeading;
