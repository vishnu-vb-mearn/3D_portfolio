import { useRef } from 'react';
import { projects } from '../data/projects';
import { useReveal } from '../hooks/useReveal';
import ProjectCard from './ProjectCard';
import SectionHeading from './SectionHeading';

function Projects() {
  const sectionRef = useRef(null);
  useReveal(sectionRef);

  const featuredProjects = projects.filter((project) => project.featured);
  const moreProjects = projects.filter((project) => !project.featured);

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 w-full py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl space-y-14 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="projects-heading"
          eyebrow="Projects"
          title="Featured Work"
          description="A selection of web applications and interactive projects. Select any card to view project details."
        />

        {/* Featured projects: larger cards (1 col mobile, 2 on md, 3 on lg) */}
        {featuredProjects.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} variant="featured" />
            ))}
          </div>
        )}

        {/* Remaining projects under "More projects" */}
        {moreProjects.length > 0 && (
          <div className="space-y-6">
            <h3 className="font-display text-xl font-semibold text-ink-primary sm:text-2xl">
              More projects
            </h3>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {moreProjects.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  variant="compact"
                  headingLevel={4}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;
