import { STATS } from '../data/portfolioData';

/* Placeholder values — see STATS in src/data/portfolioData.ts */
export function StatsSection() {
  return (
    <section aria-label="Design experience statistics (placeholder values)">
      <div className="w-[min(1200px,calc(100%-48px))] mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 py-10">
        {STATS.map((stat) => (
          <div key={stat.label}>
            <strong className="block font-display font-medium text-4xl leading-[1.1] tabular-nums">
              {stat.value}
            </strong>
            <span className="text-ink-2 text-[15px]">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
