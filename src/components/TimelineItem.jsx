import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import GlassCard from './GlassCard';

// Theme accents distinguish training/experience (cyan) from education (purple).
const TYPE_STYLES = {
  experience: {
    label: 'Training & Experience',
    glow: 'cyan',
    dot: 'bg-cyan-glow shadow-[0_0_16px_rgba(34,211,238,0.85)] ring-cyan-glow/30',
    badge: 'border-cyan-glow/35 bg-cyan-glow/10 text-cyan-soft',
    org: 'text-cyan-soft',
    Icon: Briefcase,
  },
  education: {
    label: 'Education',
    glow: 'purple',
    dot: 'bg-purple-nebula shadow-[0_0_16px_rgba(139,92,246,0.85)] ring-purple-nebula/30',
    badge: 'border-purple-nebula/35 bg-purple-nebula/15 text-purple-soft',
    org: 'text-purple-soft',
    Icon: GraduationCap,
  },
};

// Hide placeholder strings beginning with "TODO" only if needed for display polish,
// or render them subtly so the owner knows what to fill in.
function isTodoValue(value) {
  return String(value ?? '').trim().toUpperCase().startsWith('TODO');
}

function TimelineItem({ item, index }) {
  const styles = TYPE_STYLES[item.type] ?? TYPE_STYLES.experience;
  const Icon = styles.Icon;
  const isRightSide = index % 2 === 1;
  const dateRange = `${item.startDate} – ${item.endDate}`;

  const hasLocation = Boolean(item.location) && !isTodoValue(item.location);
  const hasNotes = Boolean(item.notes) && !isTodoValue(item.notes);

  return (
    <li className="relative md:grid md:grid-cols-2 md:gap-8">
      {/* Accent dot positioned on the left rail (mobile) or center rail (md+) */}
      <span
        aria-hidden="true"
        className={[
          'absolute top-7 left-3 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full ring-4 md:left-1/2',
          styles.dot,
        ].join(' ')}
      />

      {/* Card column: left-aligned on mobile, alternating left/right from md */}
      <div
        data-reveal="card"
        className={[
          'min-w-0 pl-9 md:pl-0',
          isRightSide ? 'md:col-start-2 md:pl-6' : 'md:col-start-1 md:pr-6',
        ].join(' ')}
      >
        <GlassCard glow={styles.glow} padding="compact" className="space-y-3.5">
          {/* Type badge + Date range */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${styles.badge}`}
            >
              <Icon size={14} aria-hidden="true" />
              <span>{styles.label}</span>
            </span>
            <time className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-star">
              {dateRange}
            </time>
          </div>

          {/* Title & Organization */}
          <div className="space-y-1">
            <h3 className="heading-card font-display font-semibold text-ink-primary break-words">
              {item.title}
            </h3>
            <p className={`text-sm font-medium break-words ${styles.org}`}>
              {item.organization}
            </p>
          </div>

          {/* Location (hidden when empty or TODO) */}
          {hasLocation && (
            <p className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
              <MapPin size={14} aria-hidden="true" className="shrink-0" />
              <span className="min-w-0 [overflow-wrap:anywhere]">{item.location}</span>
            </p>
          )}

          {/* Description */}
          {item.description && (
            <p className="text-sm leading-relaxed text-ink-secondary [overflow-wrap:anywhere]">
              {item.description}
            </p>
          )}

          {/* Optional note (hidden when empty or TODO) */}
          {hasNotes && (
            <p className="text-xs leading-relaxed text-ink-muted [overflow-wrap:anywhere]">
              {item.notes}
            </p>
          )}

          {/* Optional highlights list */}
          {Array.isArray(item.highlights) && item.highlights.length > 0 && (
            <ul className="list-disc space-y-1 pl-5 text-sm text-ink-secondary">
              {item.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}
        </GlassCard>
      </div>
    </li>
  );
}

export default TimelineItem;
