import {
  DIGITAL_MARKETING_SKILLS,
  GRAPHIC_DESIGN_SKILLS,
} from '../data/portfolioData';

export function SkillsSection() {
  return (
    <section id="skills" className="py-section-lg border-b border-outline">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-12 flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm uppercase tracking-widest text-accent-ink">
            Capabilities &amp; Stack
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-background">
            My Skills &amp; Tools
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
          <div className="lg:col-span-4 bg-surface border border-outline rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between pb-gutter-sm border-b border-outline">
              <h3 className="font-headline text-headline-md text-on-surface">
                Graphic Design
              </h3>
              <span className="material-symbols-outlined text-xl text-accent-ink" aria-hidden="true">
                draw
              </span>
            </div>
            <div className="flex flex-wrap gap-gutter-sm">
              {GRAPHIC_DESIGN_SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-2 rounded-full bg-surface-muted text-on-surface font-label text-label-md"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 bg-surface border border-outline rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between pb-gutter-sm border-b border-outline">
              <h3 className="font-headline text-headline-md text-on-surface">
                Digital Marketing
              </h3>
              <span className="material-symbols-outlined text-xl text-accent-ink" aria-hidden="true">
                trending_up
              </span>
            </div>
            <div className="flex flex-wrap gap-gutter-sm">
              {DIGITAL_MARKETING_SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-2 rounded-full bg-surface-muted text-on-surface font-label text-label-md"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 bg-surface border border-outline rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between pb-gutter-sm border-b border-outline">
              <h3 className="font-headline text-headline-md text-on-surface">
                Design Software
              </h3>
              <span className="material-symbols-outlined text-xl text-accent-ink" aria-hidden="true">
                desktop_mac
              </span>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-md p-3 rounded-lg bg-background border border-outline">
                <svg className="w-9 h-9 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                  <rect width="36" height="36" rx="8" fill="#001E36" />
                  <text
                    x="18"
                    y="24"
                    textAnchor="middle"
                    fill="#31A8FF"
                    fontFamily="Space Grotesk, sans-serif"
                    fontWeight="700"
                    fontSize="16"
                  >
                    Ps
                  </text>
                </svg>
                <div className="flex flex-col">
                  <span className="font-headline text-headline-sm text-on-surface">
                    Adobe Photoshop
                  </span>
                  <span className="font-body text-body-sm text-on-surface-muted">
                    Photo editing, retouching &amp; social graphics
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-gutter-md p-3 rounded-lg bg-background border border-outline">
                <svg className="w-9 h-9 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                  <rect width="36" height="36" rx="8" fill="#330000" />
                  <text
                    x="18"
                    y="24"
                    textAnchor="middle"
                    fill="#FF9A00"
                    fontFamily="Space Grotesk, sans-serif"
                    fontWeight="700"
                    fontSize="16"
                  >
                    Ai
                  </text>
                </svg>
                <div className="flex flex-col">
                  <span className="font-headline text-headline-sm text-on-surface">
                    Adobe Illustrator
                  </span>
                  <span className="font-body text-body-sm text-on-surface-muted">
                    Vector artwork, posters &amp; layout systems
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-gutter-md p-3 rounded-lg bg-background border border-outline">
                <svg className="w-9 h-9 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                  <rect width="36" height="36" rx="8" fill="#171717" />
                  <path
                    d="M15 11.5C15 10.12 16.12 9 17.5 9H20V14H17.5C16.12 14 15 12.88 15 11.5Z"
                    fill="#F24E1E"
                  />
                  <path
                    d="M20 9H22.5C23.88 9 25 10.12 25 11.5C25 12.88 23.88 14 22.5 14H20V9Z"
                    fill="#FF7262"
                  />
                  <path
                    d="M25 16.5C25 17.88 23.88 19 22.5 19C21.12 19 20 17.88 20 16.5C20 15.12 21.12 14 22.5 14C23.88 14 25 15.12 25 16.5Z"
                    fill="#1ABCFE"
                  />
                  <path
                    d="M15 21.5C15 20.12 16.12 19 17.5 19H20V21.5C20 22.88 18.88 24 17.5 24C16.12 24 15 22.88 15 21.5Z"
                    fill="#0ACF83"
                  />
                  <path
                    d="M15 16.5C15 15.12 16.12 14 17.5 14H20V19H17.5C16.12 19 15 17.88 15 16.5Z"
                    fill="#A259FF"
                  />
                </svg>
                <div className="flex flex-col">
                  <span className="font-headline text-headline-sm text-on-surface">
                    Figma
                  </span>
                  <span className="font-body text-body-sm text-on-surface-muted">
                    Digital banners, UI layouts &amp; web visuals
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
