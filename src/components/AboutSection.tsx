import { ABOUT_PORTRAIT_IMAGE } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  return (
    <section id="about" className="py-section-lg border-b border-outline">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-16 items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <div className="bg-surface border border-outline rounded-xl p-gutter-md">
            <div className="overflow-hidden rounded-lg bg-surface-muted aspect-[3/4]">
              <SafeImage
                src={ABOUT_PORTRAIT_IMAGE}
                alt="Portrait of Naznin Hasan Tithy"
                className="w-full h-full object-cover"
                fallbackTitle="Naznin Hasan Tithy"
                fallbackSubtitle="Dhaka, Bangladesh"
              />
            </div>
            <div className="pt-gutter-md flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm text-on-surface-muted">
                NAZNIN HASAN TITHY · DHAKA, BD
              </span>
              <span className="material-symbols-outlined text-base text-accent-ink" aria-hidden="true">
                photo_camera
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase tracking-widest text-accent-ink">
              About Me
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-background text-balance">
              Get to Know Me
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-md max-w-prose">
            <p className="font-body text-body-lg text-on-background text-pretty">
              I am Naznin Hasan Tithy, a creative Graphic Designer and Digital Marketer passionate about visual communication, creative design, and digital platforms. I enjoy creating engaging visual content and helping businesses build a stronger online presence through creative ideas and digital strategies.
            </p>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              My work bridges thoughtful visual craft with how people actually discover and interact with content online. Whether I am composing a promotional poster, designing social media graphics, or managing a Facebook page, I focus on clarity, balance, and purposeful storytelling.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
            <div className="bg-surface border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="material-symbols-outlined text-2xl text-accent-ink" aria-hidden="true">
                palette
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface">Creative Interests</h3>
              <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                Editorial typography, expressive poster layouts, cohesive social media visuals, and digital platform growth.
              </p>
            </div>
            <div className="bg-surface border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="material-symbols-outlined text-2xl text-accent-ink" aria-hidden="true">
                layers
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface">Design Approach</h3>
              <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                Start with clear communication goals, pair clean visual hierarchy with digital strategy, and refine every detail.
              </p>
            </div>
          </div>

          <article className="bg-surface border border-outline rounded-lg p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-accent-ink">
                Educational Background
              </span>
              <h3 className="font-headline text-headline-md text-on-surface">
                Chuadanga Government College
              </h3>
              <p className="font-body text-body-md text-on-surface-muted">
                Honours in Islamic History and Culture
              </p>
            </div>
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-soft text-on-primary-soft shrink-0">
              <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                school
              </span>
            </span>
          </article>
        </div>
      </div>
    </section>
  );
}
