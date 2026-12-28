import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (project && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  if (!project) {
    return <dialog ref={dialogRef} onClose={onClose} aria-label="Project case study" />;
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) dialogRef.current?.close();
      }}
      aria-labelledby="modal-project-title"
      className="m-auto max-h-[calc(100dvh-32px)] border border-line-strong rounded-panel p-0 bg-card text-ink w-[min(920px,calc(100%-32px))] shadow-[0_32px_80px_-24px_rgba(31,27,22,0.45)] backdrop:bg-[rgba(18,17,15,0.66)]"
    >
      <button
        ref={closeRef}
        type="button"
        onClick={() => dialogRef.current?.close()}
        aria-label="Close case study"
        className="absolute top-3 right-3 w-10 h-10 rounded-control border border-line-strong bg-card grid place-items-center cursor-pointer z-10 text-ink"
      >
        <X size={18} strokeWidth={1.5} aria-hidden="true" />
      </button>
      <div className="grid md:grid-cols-2">
        <div className="bg-raised grid place-items-center p-6 border-b md:border-b-0 md:border-r border-line min-h-64">
          <SafeImage
            src={project.image}
            alt={`${project.title} presentation`}
            className={`w-full h-full max-h-[560px] rounded-sm ${
              project.imageFit === 'contain' ? 'object-contain' : 'object-cover'
            }`}
            fallbackTitle={project.title}
            fallbackSubtitle={project.category}
          />
        </div>
        <div className="p-8 md:p-9 max-h-[calc(100dvh-64px)] overflow-auto">
          <p className="text-sm text-ink-3 m-0">{project.category}</p>
          <h3
            id="modal-project-title"
            className="font-display font-medium text-[28px] leading-tight mt-2 mb-1"
          >
            {project.title}
          </h3>
          <p className="text-accent font-semibold m-0 mb-5">
            {project.modalSubtitle ?? 'Original portfolio design by Naznin Hasan Tithy'}
          </p>

          <h4 className="font-semibold text-base mt-6 mb-1">Overview</h4>
          <p className="text-ink-2 m-0">{project.overview}</p>
          <h4 className="font-semibold text-base mt-6 mb-1">Objective</h4>
          <p className="text-ink-2 m-0">{project.objectives}</p>
          <h4 className="font-semibold text-base mt-6 mb-1">Concept</h4>
          <p className="text-ink-2 m-0">{project.concept}</p>
          <h4 className="font-semibold text-base mt-6 mb-1">Process</h4>
          <p className="text-ink-2 m-0">{project.process}</p>
          <h4 className="font-semibold text-base mt-6 mb-1">Presentation</h4>
          <p className="text-ink-2 m-0">{project.presentation}</p>
          <p className="text-sm text-ink-3 mt-8 mb-0">
            {project.footerLabel ?? 'Original portfolio design · Naznin Hasan Tithy'}
          </p>
        </div>
      </div>
    </dialog>
  );
}
