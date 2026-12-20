import { useRef } from 'react';
import { education } from '../data/education';
import { experience } from '../data/experience';
import { useReveal } from '../hooks/useReveal';
import SectionHeading from './SectionHeading';
import TimelineItem from './TimelineItem';

// Convert "Present" or "Month YYYY" strings into sortable timestamps.
function toTimestamp(dateLabel) {
  if (!dateLabel) return 0;
  if (String(dateLabel).trim().toLowerCase() === 'present') {
    return Number.POSITIVE_INFINITY;
  }
  const parsed = Date.parse(`1 ${dateLabel}`);
  return Number.isNaN(parsed) ? 0 : parsed;
}

// Merge experience and education entries into one newest-first timeline list.
function buildTimelineItems() {
  const experienceItems = experience.map((entry) => ({
    id: entry.id,
    type: 'experience',
    title: entry.role,
    organization: entry.organization,
    location: entry.location,
    startDate: entry.startDate,
    endDate: entry.endDate,
    description: entry.description,
    notes: entry.notes,
    sortValue: toTimestamp(entry.endDate),
    startSortValue: toTimestamp(entry.startDate),
  }));

  const educationItems = education.map((entry) => ({
    id: entry.id,
    type: 'education',
    title: entry.degree,
    organization: entry.institution,
    location: entry.location,
    startDate: entry.startDate,
    endDate: entry.endDate,
    description: entry.description ?? '',
    highlights: entry.highlights,
    sortValue: toTimestamp(entry.endDate),
    startSortValue: toTimestamp(entry.startDate),
  }));

  return [...experienceItems, ...educationItems].sort((a, b) => {
    if (b.sortValue !== a.sortValue) return b.sortValue - a.sortValue;
    return b.startSortValue - a.startSortValue;
  });
}

function Experience() {
  const sectionRef = useRef(null);
  useReveal(sectionRef);

  const timelineItems = buildTimelineItems();

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 w-full overflow-x-clip py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="experience-heading"
          eyebrow="Experience & Education"
          title="My Journey"
          description="Training and academic milestones, ordered newest first."
        />

        {/* Vertical timeline rail: left-aligned on mobile, centered from md */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-y-2 left-3 w-px -translate-x-1/2 bg-gradient-to-b from-cyan-glow/70 via-purple-nebula/60 to-transparent md:left-1/2"
          />

          <ol className="space-y-8 md:space-y-10">
            {timelineItems.map((item, index) => (
              <TimelineItem key={item.id} item={item} index={index} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Experience;
