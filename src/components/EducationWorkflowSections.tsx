import { JOURNEY_ENTRIES, WORKFLOW_STEPS } from '../data/portfolioData';

export function JourneySection() {
  return (
    <section id="journey" className="py-16 lg:py-24 border-t border-line">
      <div className="w-[min(1200px,calc(100%-48px))] mx-auto">
        <div className="max-w-3xl mb-12">
          <h2 className="font-display font-medium text-4xl leading-[1.12] m-0 mb-3">
            My journey
          </h2>
          <p className="text-ink-2 m-0 max-w-xl">
            Education first, design always. Add experience entries here as roles and
            freelance work grow.
          </p>
        </div>

        <div className="max-w-[44rem] pl-8 border-l border-line-strong">
          {JOURNEY_ENTRIES.map((entry) => (
            <article
              key={entry.title}
              className="relative bg-card border border-line rounded-card p-6 sm:p-7 mb-5"
            >
              <span
                aria-hidden="true"
                className={`absolute -left-[37px] top-8 w-2.5 h-2.5 rounded-full border-2 ${
                  entry.isCurrent
                    ? 'bg-accent border-accent'
                    : 'bg-card border-ink-3'
                }`}
              />
              <p
                className={`text-sm font-semibold m-0 tabular-nums ${
                  entry.isCurrent ? 'text-accent' : 'text-ink-3'
                }`}
              >
                {entry.when}
              </p>
              <h3 className="font-display font-medium text-[22px] mt-1 mb-1">{entry.title}</h3>
              {entry.org && <p className="font-semibold text-ink m-0">{entry.org}</p>}
              <p className="text-ink-2 m-0">{entry.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WorkflowSection() {
  return (
    <section id="workflow" className="py-16 lg:py-24 bg-raised border-t border-line">
      <div className="w-[min(1200px,calc(100%-48px))] mx-auto">
        <div className="max-w-3xl mb-12">
          <h2 className="font-display font-medium text-4xl leading-[1.12] m-0 mb-3">
            How I work
          </h2>
          <p className="text-ink-2 m-0 max-w-xl">
            A simple, reliable process — from first brief to polished, print- or feed-ready
            files.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {WORKFLOW_STEPS.map((step) => (
            <article key={step.number}>
              <span className="font-display font-medium text-[15px] text-ink-3 tabular-nums">
                {step.number}
              </span>
              <h3 className="font-display font-medium text-[19px] mt-2 mb-1">{step.title}</h3>
              <p className="text-ink-2 text-[15px] m-0">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
