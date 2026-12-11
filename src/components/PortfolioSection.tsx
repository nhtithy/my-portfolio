import { useState } from 'react';
import {
  PORTFOLIO_FILTERS,
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
} from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export function PortfolioSection({ onSelectProject }: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter(
          (p) => p.category === activeFilter || p.tags.includes(activeFilter)
        );

  return (
    <section id="portfolio" className="py-section-lg border-b border-outline">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-12 flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase tracking-widest text-accent-ink">
              Selected Works
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-background">
              Some Things I&apos;ve Created
            </h2>
          </div>
          <p className="font-body text-body-sm text-on-surface-muted max-w-md text-pretty">
            Editable sample portfolio pieces &amp; AI-generated demo concepts showcasing layout craft, visual hierarchy, and digital presentation.
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-gutter-sm"
          role="group"
          aria-label="Filter portfolio projects by category"
        >
          {PORTFOLIO_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`inline-flex items-center px-gutter-md py-2 rounded-full border font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface text-on-surface-muted border-outline hover:border-ink hover:text-on-surface'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="bg-surface text-on-surface border border-outline rounded-xl overflow-hidden flex flex-col justify-between transition-transform duration-surface-enter hover:-translate-y-1 hover:border-primary group"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Open case study for ${project.title}`}
                  className="block w-full text-left overflow-hidden bg-surface-muted aspect-[4/3] border-b border-outline cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <SafeImage
                    src={project.image}
                    alt={`${project.title} preview`}
                    className={`w-full h-full transition-transform duration-surface-enter group-hover:scale-105 ${
                      project.imageFit === 'contain' ? 'object-contain' : 'object-cover'
                    }`}
                    fallbackTitle={project.title}
                    fallbackSubtitle={project.category}
                  />
                </button>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-accent-ink">
                    {project.badgeLabel ?? `Demo Concept · ${project.category}`}
                  </span>
                  <h3 className="font-headline text-headline-md text-on-surface">
                    {project.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-muted text-pretty pt-gutter-xs">
                    {project.shortDescription}
                  </p>
                </div>
              </div>
              <footer className="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-outline flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-accent-ink hover:text-on-primary-soft focus-visible:outline-2 focus-visible:outline-primary rounded-sm cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>View Project</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    arrow_outward
                  </span>
                </button>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
