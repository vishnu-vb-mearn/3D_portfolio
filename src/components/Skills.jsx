import { useRef } from 'react';
import { skillGroups } from '../data/skills';
import { useReveal } from '../hooks/useReveal';
import GlassCard from './GlassCard';
import SectionHeading from './SectionHeading';
import SkillBadge from './SkillBadge';

// Rotates subtle theme accents across category cards.
const CATEGORY_ACCENTS = {
  frontend: 'cyan',
  backend: 'purple',
  database: 'gold',
  other: 'cyan',
};

function Skills() {
  const sectionRef = useRef(null);
  useReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 w-full py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="skills-heading"
          eyebrow="Skills"
          title="Technologies & Tools"
          description="Grouped overview of the languages, frameworks, and tools I work with."
        />

        {/* 1 column on mobile, 2 on md, 3 on lg */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const accent = CATEGORY_ACCENTS[group.id] ?? 'cyan';

            return (
              <GlassCard
                key={group.id}
                data-reveal="card"
                glow={accent}
                className="flex flex-col gap-5"
              >
                <h3 className="heading-card font-display font-semibold text-ink-primary">
                  {group.category}
                </h3>

                <ul
                  aria-label={`${group.category} skills`}
                  className="flex flex-wrap gap-2.5"
                >
                  {group.items.map((item) => (
                    <SkillBadge
                      key={item.name}
                      name={item.name}
                      icon={item.icon}
                      accent={accent}
                    />
                  ))}
                </ul>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
