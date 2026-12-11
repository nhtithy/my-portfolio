import { WORKFLOW_STEPS } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section id="education" className="py-section-lg bg-primary-soft/60 border-b border-outline">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm uppercase tracking-widest text-accent-ink">
            Academic Foundation
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-background text-balance">
            My Educational Background
          </h2>
          <p className="font-body text-body-md text-on-surface-muted max-w-md text-pretty">
            Studying history and culture deepens my appreciation for visual heritage, narrative context, and meaningful human communication.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="relative pl-8 border-l border-outline-strong">
            <span
              className="absolute -left-2 top-2 w-4 h-4 rounded-full bg-primary border-4 border-background"
              aria-hidden="true"
            />
            <article className="bg-surface border border-outline rounded-xl p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="px-3 py-1 rounded-full bg-blush-rose text-on-blush-rose font-label text-label-md">
                  Honours
                </span>
                <span className="material-symbols-outlined text-2xl text-on-surface-muted" aria-hidden="true">
                  menu_book
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-md text-on-surface">
                  Islamic History and Culture
                </h3>
                <p className="font-body text-body-lg text-on-surface-muted">
                  Chuadanga Government College
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WorkflowSection() {
  return (
    <section id="workflow" className="py-section-lg border-b border-outline">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-12 flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm uppercase tracking-widest text-accent-ink">
            How I Work
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-background">
            My Creative Workflow
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch">
          {WORKFLOW_STEPS.map((step) => (
            <article
              key={step.number}
              className="bg-surface border border-outline rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-lg"
            >
              <span className="font-label text-label-sm text-accent-ink tabular-nums">
                {step.number}
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {step.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
