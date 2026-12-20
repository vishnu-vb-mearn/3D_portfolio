import { useRef } from 'react';
import { Briefcase, Compass, GraduationCap, MapPin } from 'lucide-react';
import profilePhoto from '../assets/profile2.jpeg';
import { education } from '../data/education';
import { experience } from '../data/experience';
import { profile } from '../data/profile';
import { useReveal } from '../hooks/useReveal';
import GlassCard from './GlassCard';
import SectionHeading from './SectionHeading';

function About() {
  const sectionRef = useRef(null);
  useReveal(sectionRef);

  const latestEducation = education[0];
  const currentExperience = experience[0];

  const quickFacts = [
    {
      id: 'location',
      label: 'Location',
      value: profile.location,
      Icon: MapPin,
      accent: 'text-cyan-soft',
    },
    {
      id: 'education',
      label: 'Education',
      value: latestEducation
        ? `${latestEducation.degree}, ${latestEducation.institution}`
        : '',
      Icon: GraduationCap,
      accent: 'text-purple-soft',
    },
    {
      id: 'currently',
      label: 'Currently',
      value: currentExperience
        ? `${currentExperience.role} at ${currentExperience.organization}`
        : '',
      Icon: Briefcase,
      accent: 'text-gold-star',
    },
    {
      id: 'open-to',
      label: 'Open to',
      value: profile.openTo,
      Icon: Compass,
      accent: 'text-cyan-soft',
    },
  ].filter((fact) => Boolean(fact.value));

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 w-full py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl space-y-8 px-4 sm:px-6 lg:space-y-10 lg:px-8">
        <SectionHeading id="about-heading" eyebrow="About Me" title="Background & Focus" />

        {/* Mobile/tablet: single column (Photo -> Text -> Quick Facts).
            Desktop (lg+): two columns with Text vertically centered beside Photo + Quick Facts. */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-6">
          {/* Circular profile photo: first below heading on mobile/tablet, top-right on desktop */}
          <div
            data-reveal="card"
            className="flex justify-center lg:col-span-5 lg:col-start-8 lg:row-start-1"
          >
            <div className="aspect-square w-[clamp(8.75rem,20vw,12.5rem)] rounded-full border border-cyan-glow/60 bg-space-900/70 p-1 shadow-[0_0_28px_-6px_rgba(34,211,238,0.5)]">
              <img
                src={profilePhoto}
                alt={`Portrait of ${profile.name}`}
                width="1976"
                height="2134"
                loading="lazy"
                decoding="async"
                className="h-full w-full rounded-full object-cover object-center"
              />
            </div>
          </div>

          {/* About text & tagline: second on mobile/tablet, vertically centered left column on desktop */}
          <div
            data-reveal="card"
            className="min-w-0 space-y-5 lg:col-span-7 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center"
          >
            {profile.aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="max-w-prose text-base leading-relaxed text-ink-secondary sm:text-[1.0625rem]"
              >
                {paragraph}
              </p>
            ))}

            {profile.tagline && (
              <p className="pt-2 font-display text-lg font-semibold text-cyan-soft">
                {profile.tagline}
              </p>
            )}
          </div>

          {/* Quick Facts card: third on mobile/tablet, directly beneath photo on desktop */}
          <GlassCard
            data-reveal="card"
            glow="cyan"
            className="lg:col-span-5 lg:col-start-8 lg:row-start-2"
          >
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-soft">
              Quick Facts
            </h3>

            <dl className="mt-5 divide-y divide-white/10">
              {quickFacts.map(({ id, label, value, Icon, accent }) => (
                <div key={id} className="flex items-start gap-3.5 py-4 first:pt-0 last:pb-0">
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-space-900/80 ${accent}`}
                  >
                    <Icon size={18} />
                  </span>
                  <div className="min-w-0 space-y-1">
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                      {label}
                    </dt>
                    <dd className="text-sm font-medium leading-snug text-ink-primary sm:text-[0.9375rem]">
                      {value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}

export default About;
