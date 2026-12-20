import GlassCard from '../components/GlassCard';
import SectionHeading from '../components/SectionHeading';
import { aboutData, siteInfo, skillGroups } from '../data/portfolioData';

function About() {
  return (
    <div className="space-y-16">
      <SectionHeading
        level={1}
        eyebrow="About"
        title={`About ${siteInfo.name}`}
        description={siteInfo.role}
      />

      {/* Bio paragraphs */}
      <GlassCard glow="cyan" className="max-w-3xl space-y-4">
        {aboutData.intro.map((paragraph, index) => (
          <p key={index} className="text-base leading-relaxed text-ink-secondary">
            {paragraph}
          </p>
        ))}
        <p className="pt-2 text-sm text-ink-muted">Location: {siteInfo.location}</p>
      </GlassCard>

      {/* Experience / Education timeline */}
      <section aria-labelledby="experience-heading" className="space-y-6">
        <SectionHeading
          id="experience-heading"
          eyebrow="Journey"
          title="Experience & Education"
          description="TODO: Replace these placeholders with your actual timeline."
        />

        <ol className="space-y-5">
          {aboutData.experience.map((item) => (
            <li key={item.id}>
              <GlassCard className="space-y-3">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="heading-card font-semibold text-ink-primary">
                    {item.role}
                  </h3>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-star">
                    {item.period}
                  </span>
                </div>
                <p className="text-sm font-medium text-purple-soft">
                  {item.organization}
                </p>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {item.summary}
                </p>
              </GlassCard>
            </li>
          ))}
        </ol>
      </section>

      {/* Detailed skills breakdown */}
      <section aria-labelledby="about-skills-heading" className="space-y-6">
        <SectionHeading id="about-skills-heading" eyebrow="Toolbox" title="Technical Skills" />

        <div className="grid gap-6 md:grid-cols-3">
          {skillGroups.map((group) => (
            <GlassCard key={group.id} glow={group.accent} className="space-y-3">
              <h3 className="heading-card font-semibold text-ink-primary">
                {group.title}
              </h3>
              <ul className="space-y-1.5 text-sm text-ink-secondary">
                {group.items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;
