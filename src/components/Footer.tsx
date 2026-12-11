import { CONTACT_EMAIL, NAV_ITEMS, SOCIAL_LINKS } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="bg-ink text-on-ink py-section-sm border-t border-outline">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-12 flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg pb-gutter-xl border-b border-on-ink/15">
          <div className="flex flex-col gap-gutter-xs">
            <p className="font-display text-headline-md text-on-ink tracking-tight">
              NAZNIN HASAN TITHY
            </p>
            <p className="font-label text-label-sm uppercase tracking-widest text-on-ink/75">
              GRAPHIC DESIGNER &amp; DIGITAL MARKETER
            </p>
            <p className="font-body text-body-md text-on-ink/90 pt-gutter-xs">
              &ldquo;Creativity meets strategy.&rdquo;
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-gutter-lg">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="font-label text-label-md text-on-ink/80 hover:text-on-ink whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-body text-body-sm text-on-ink/80 hover:text-on-ink"
            >
              {CONTACT_EMAIL}
            </a>
            <span className="text-on-ink/40" aria-hidden="true">
              ·
            </span>
            <span className="font-body text-body-sm text-on-ink/70">
              © 2026 Naznin Hasan Tithy. All rights reserved.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-label-sm text-on-ink/80 hover:text-on-ink whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex items-center gap-gutter-xs px-3.5 py-2 rounded-full bg-surface text-on-surface hover:bg-primary hover:text-on-primary font-label text-label-sm transition-colors whitespace-nowrap shrink-0"
            >
              <span>Top</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                arrow_upward
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
