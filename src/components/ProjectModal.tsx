import { useEffect } from 'react';
import type { PortfolioProject } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      aria-describedby="modal-project-subtitle"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-ink/65 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface text-on-surface border border-outline rounded-xl max-w-3xl w-full shadow-2xl my-auto max-h-[92vh] overflow-y-auto">
        <div className="p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
          <header className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-outline">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-accent-ink">
                {project.badgeLabel ?? `Demo Concept · ${project.category}`}
              </span>
              <h2
                id="modal-project-title"
                className="font-headline text-headline-lg-mobile md:text-headline-md text-on-surface"
              >
                {project.title}
              </h2>
              <p id="modal-project-subtitle" className="font-body text-body-sm text-on-surface-muted">
                {project.modalSubtitle ?? 'AI-generated demo concept for portfolio presentation.'}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-muted text-on-surface hover:bg-outline transition-colors shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                close
              </span>
            </button>
          </header>

          <div className="overflow-hidden rounded-lg bg-surface-muted aspect-[16/10] border border-outline">
            <SafeImage
              src={project.image}
              alt={`${project.title} presentation`}
              className={`w-full h-full ${
                project.imageFit === 'contain' ? 'object-contain' : 'object-cover'
              }`}
              fallbackTitle={project.title}
              fallbackSubtitle={project.category}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-on-surface">Project Overview</h3>
              <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                {project.overview}
              </p>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-on-surface">Design Objectives</h3>
              <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                {project.objectives}
              </p>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-on-surface">Creative Concept</h3>
              <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                {project.concept}
              </p>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-on-surface">Design Process</h3>
              <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                {project.process}
              </p>
            </div>
          </div>

          <div className="bg-background border border-outline rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-headline-sm text-on-surface">
              Final Design Presentation
            </h3>
            <p className="font-body text-body-sm text-on-surface-muted text-pretty">
              {project.presentation}
            </p>
          </div>

          <footer className="pt-gutter-md border-t border-outline flex flex-wrap items-center justify-between gap-gutter-md">
            <span className="font-label text-label-sm text-on-surface-muted">
              {project.footerLabel ?? 'Editable Demo Concept · Not a real client project'}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="px-gutter-lg py-2.5 rounded-full bg-ink text-on-ink font-label text-label-lg hover:bg-primary hover:text-on-primary transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Close Case Study
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
}
