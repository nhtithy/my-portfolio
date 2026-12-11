import { HERO_IMAGE } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  return (
    <section id="home" className="pt-section-sm pb-section-lg md:pt-20 md:pb-28 border-b border-outline">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-gutter-xs px-3.5 py-1.5 rounded-full bg-primary-soft text-on-primary-soft font-label text-label-md whitespace-nowrap shrink-0">
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                bolt
              </span>
              <span>Open to Opportunities</span>
            </span>

            <span className="inline-flex items-center gap-gutter-xs px-3.5 py-1.5 rounded-full bg-surface border border-outline text-on-surface-muted font-label text-label-md whitespace-nowrap shrink-0">
              <span className="material-symbols-outlined text-base text-on-surface" aria-hidden="true">
                location_on
              </span>
              <span>Dhaka, Bangladesh</span>
            </span>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <p className="font-label text-label-sm uppercase tracking-widest text-accent-ink">
              HELLO, I&apos;M
            </p>
            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-background text-balance tracking-tight">
              NAZNIN HASAN TITHY
            </h1>
            <p className="font-headline text-headline-sm text-on-surface-muted uppercase tracking-wide">
              GRAPHIC DESIGNER &amp; DIGITAL MARKETER
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm max-w-prose">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-background text-balance">
              Creative Designs. Smart Ideas. Digital Experiences.
            </h2>
            <p className="font-body text-body-lg text-on-surface-muted text-pretty">
              I transform ideas into engaging visual experiences through graphic design and digital marketing.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap shrink-0"
            >
              <span>Explore My Work</span>
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                arrow_downward
              </span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-surface text-on-surface border border-outline-strong font-label text-label-lg transition-colors duration-state-change hover:border-ink hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap shrink-0"
            >
              <span>Let&apos;s Connect</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <div
            className="hidden sm:block absolute -top-4 -right-4 w-40 h-40 rounded-full bg-primary/45 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="hidden sm:block absolute -bottom-4 -left-4 w-28 h-28 rounded-xl bg-primary-soft border border-primary/40 pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative bg-surface border border-outline rounded-xl p-gutter-md shadow-sm">
            <div className="relative overflow-hidden rounded-lg bg-surface-muted aspect-[4/3]">
              <SafeImage
                src={HERO_IMAGE}
                alt="Editorial graphic design studio composition with posters, typography cards, and color swatches"
                className="w-full h-full object-cover"
                fallbackTitle="Editorial & Digital Craft"
                fallbackSubtitle="Visual Direction Studio"
              />
            </div>

            <div className="pt-gutter-md flex items-center justify-between gap-gutter-sm">
              <div className="flex flex-col">
                <span className="font-label text-label-sm uppercase text-on-surface-muted">
                  Visual Direction
                </span>
                <span className="font-headline text-headline-sm text-on-surface">
                  Editorial &amp; Digital Craft
                </span>
              </div>
              <div className="flex items-center gap-gutter-xs shrink-0">
                <span className="px-2.5 py-1 rounded-full bg-surface-muted border border-outline font-label text-label-sm text-on-surface">
                  Ps
                </span>
                <span className="px-2.5 py-1 rounded-full bg-blush-rose font-label text-label-sm text-on-blush-rose">
                  Ai
                </span>
                <span className="px-2.5 py-1 rounded-full bg-primary-soft font-label text-label-sm text-on-primary-soft">
                  Figma
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
