import { useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import SectionHeading from '../components/SectionHeading';
import { projectCategories, projects } from '../data/portfolioData';

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <div className="space-y-10">
      <SectionHeading
        level={1}
        eyebrow="Work"
        title="Projects"
        description="Filter projects by category. All entries below are TODO placeholders in src/data/portfolioData.js."
      />

      {/* Accessible category filter buttons (each >=44px tall) */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2"
      >
        {projectCategories.map((category) => {
          const isSelected = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActiveCategory(category)}
              className={[
                'inline-flex min-h-11 items-center rounded-xl border px-4 text-sm font-medium transition-colors',
                isSelected
                  ? 'border-cyan-glow/60 bg-cyan-glow/15 text-cyan-soft'
                  : 'border-white/15 bg-space-900/60 text-ink-secondary hover:border-white/30 hover:text-ink-primary',
              ].join(' ')}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Live count announcement for screen readers */}
      <p className="sr-only" aria-live="polite">
        Showing {filteredProjects.length} project
        {filteredProjects.length === 1 ? '' : 's'}
      </p>

      {filteredProjects.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <p className="glass-panel rounded-2xl p-6 text-sm text-ink-secondary">
          No projects in this category yet. Add entries in src/data/portfolioData.js.
        </p>
      )}
    </div>
  );
}

export default Projects;
