import { ArrowDown, Mail } from 'lucide-react';

const SHEET_BASE =
  'absolute bg-white p-3 border-2 border-ink shadow-[0_24px_48px_-24px_rgba(31,27,22,0.35)]';

export function HeroSection() {
  return (
    <section className="border-b border-line">
      <div className="w-[min(1200px,calc(100%-48px))] mx-auto grid lg:grid-cols-[1.05fr_0.95fr] gap-16 items-center py-16 lg:py-24">
        <div>
          <span className="inline-block bg-accent text-white font-display font-semibold text-lg px-4 py-2 rounded-tag -rotate-2 mb-8 shadow-[0_10px_24px_-12px_rgba(31,27,22,0.45)]">
            Naznin Hasan Tithy
          </span>
          <h1 className="font-display font-semibold text-[42px] leading-[1.04] sm:text-6xl lg:text-[72px] m-0 mb-6 max-w-[14ch] text-balance">
            Graphic <span className="text-accent">designer</span> and digital marketer
          </h1>
          <p className="text-lg leading-relaxed text-ink-2 max-w-xl m-0 mb-8">
            I turn briefs into posters, social graphics and campaign visuals people stop
            scrolling for — designed in Dhaka, delivered for brands everywhere.
          </p>
          <div className="flex flex-wrap gap-3 mb-5">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 h-12 px-5 rounded-control bg-accent text-white font-semibold hover:bg-accent-hover active:scale-[0.98] transition-[background-color,transform] duration-200"
            >
              <Mail size={18} strokeWidth={1.5} aria-hidden="true" />
              Hire me
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 h-12 px-5 rounded-control bg-card border border-line-strong font-semibold hover:bg-raised active:scale-[0.98] transition-[background-color,transform] duration-200"
            >
              <ArrowDown size={18} strokeWidth={1.5} aria-hidden="true" />
              See selected work
            </a>
          </div>
          <p className="flex items-center gap-2 text-[15px] font-medium text-ink-2 m-0">
            <span className="w-2 h-2 rounded-full bg-accent flex-none" aria-hidden="true" />
            Open to full-time roles and freelance projects
          </p>
        </div>

        <div className="relative min-h-[340px] sm:min-h-[400px] lg:min-h-[440px]" aria-label="Printed portfolio pieces">
          <figure className={`${SHEET_BASE} w-[62%] h-[78%] right-0 top-0 rotate-3 m-0`}>
            <img
              src="/assets/aistudio/lux_presentstion-01_11e5d7b2.jpg"
              alt="Lux body wash social media post design"
              className="w-full h-full object-cover"
            />
          </figure>
          <figure className={`${SHEET_BASE} w-[66%] h-[82%] left-0 top-[12%] -rotate-2 m-0`}>
            <img
              src="/assets/aistudio/Flyer_5-01_1a53073f.jpg"
              alt="Explore The World travel flyer design"
              className="w-full h-full object-cover object-top"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
