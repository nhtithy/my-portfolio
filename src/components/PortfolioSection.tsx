import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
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
    <section id="work" className="py-16 lg:py-24 border-t border-line">
      <div className="w-[min(1200px,calc(100%-48px))] mx-auto">
        <div className="max-w-3xl mb-12">
          <h2 className="font-display font-medium text-4xl leading-[1.12] m-0 mb-3">
            Selected work
          </h2>
          <p className="text-ink-2 m-0 max-w-xl">
            Real portfolio pieces — posters, flyers, social posts and brand collateral.
            Select any piece for the full case study: objective, concept and process.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter portfolio by category">
          {PORTFOLIO_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 rounded-tag border font-medium text-[15px] cursor-pointer transition-[background-color,border-color,color] duration-200 ${
                  isActive
                    ? 'bg-ink border-ink text-bg'
                    : 'bg-card border-line-strong text-ink-2 hover:bg-raised hover:text-ink'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="bg-card border border-line rounded-card overflow-hidden flex flex-col hover:border-line-strong transition-colors duration-200"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                aria-label={`Open case study for ${project.title}`}
                className="block w-full p-4 bg-raised aspect-[4/3] cursor-pointer border-0"
              >
                <SafeImage
                  src={project.image}
                  alt={`${project.title} preview`}
                  className={`w-full h-full rounded-sm ${
                    project.imageFit === 'contain' ? 'object-contain' : 'object-cover'
                  }`}
                  fallbackTitle={project.title}
                  fallbackSubtitle={project.category}
                />
              </button>
              <div className="p-5 sm:p-6 flex flex-col gap-1 flex-1">
                <p className="text-sm text-ink-3 m-0">{project.category}</p>
                <h3 className="font-display font-medium text-[21px] leading-snug m-0">
                  {project.title}
                </h3>
                <p className="text-ink-2 text-[15px] m-0 flex-1">
                  {project.shortDescription}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="self-start inline-flex items-center gap-2 pt-2 bg-transparent border-0 p-0 font-semibold text-[15px] text-accent hover:text-accent-hover hover:underline underline-offset-4 cursor-pointer"
                >
                  View case study
                  <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
