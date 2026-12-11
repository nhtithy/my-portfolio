import { DIGITAL_MARKETING_SERVICES, GRAPHIC_DESIGN_SERVICES } from '../data/portfolioData';

export function ServicesSection() {
  return (
    <section id="services" className="py-section-lg border-b border-outline">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-12 flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase tracking-widest text-accent-ink">
              What I Do
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-background">
              My Services
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-muted max-w-md text-pretty">
            Focused graphic design and digital marketing support tailored for clarity, engagement, and modern online presence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between pb-gutter-sm border-b border-outline">
              <h3 className="font-headline text-headline-md text-on-background">
                Graphic Design Services
              </h3>
              <span className="font-label text-label-sm text-on-surface-muted tabular-nums">
                04 SERVICES
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {GRAPHIC_DESIGN_SERVICES.map((service) => (
                <article
                  key={service.title}
                  className="bg-surface border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-md transition-transform duration-surface-enter hover:-translate-y-1 hover:border-primary"
                >
                  <span className="w-11 h-11 rounded-full bg-primary-soft text-on-primary-soft inline-flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-xl" aria-hidden="true">
                      {service.icon}
                    </span>
                  </span>
                  <div className="flex flex-col gap-gutter-xs">
                    <h4 className="font-headline text-headline-sm text-on-surface">
                      {service.title}
                    </h4>
                    <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                      {service.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between pb-gutter-sm border-b border-outline">
              <h3 className="font-headline text-headline-md text-on-background">
                Digital Marketing Services
              </h3>
              <span className="font-label text-label-sm text-on-surface-muted tabular-nums">
                04 SERVICES
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {DIGITAL_MARKETING_SERVICES.map((service) => (
                <article
                  key={service.title}
                  className="bg-surface border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-md transition-transform duration-surface-enter hover:-translate-y-1 hover:border-primary"
                >
                  <span className="w-11 h-11 rounded-full bg-blush-rose text-on-blush-rose inline-flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-xl" aria-hidden="true">
                      {service.icon}
                    </span>
                  </span>
                  <div className="flex flex-col gap-gutter-xs">
                    <h4 className="font-headline text-headline-sm text-on-surface">
                      {service.title}
                    </h4>
                    <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                      {service.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
