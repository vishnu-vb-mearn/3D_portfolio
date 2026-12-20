// Reusable translucent panel styled for the Developer Universe theme.
const glowStyles = {
  none: '',
  cyan: 'glow-cyan',
  purple: 'glow-purple',
  gold: 'glow-gold',
};

const paddingStyles = {
  default: 'p-6 sm:p-7',
  compact: 'p-5 sm:p-6',
};

function GlassCard({
  as: Tag = 'div',
  glow = 'none',
  padding = 'default',
  className = '',
  children,
  ...rest
}) {
  const glowClass = glowStyles[glow] ?? '';
  const paddingClass = paddingStyles[padding] ?? paddingStyles.default;

  return (
    <Tag
      className={`glass-panel min-w-0 rounded-2xl ${paddingClass} ${glowClass} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export default GlassCard;
