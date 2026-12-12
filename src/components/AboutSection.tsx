import { ABOUT_PORTRAIT_IMAGE, TOOLS } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-24 border-t border-line">
      <div className="w-[min(1200px,calc(100%-48px))] mx-auto grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16 items-center">
        <figure className="m-0 bg-white border-2 border-ink p-3 pb-4 -rotate-[1.5deg] shadow-[0_24px_48px_-24px_rgba(31,27,22,0.35)]">
          <SafeImage
            src={ABOUT_PORTRAIT_IMAGE}
            alt="Portrait of Naznin Hasan Tithy"
            className="w-full aspect-[4/4.4] object-cover"
            fallbackTitle="Naznin Hasan Tithy"
            fallbackSubtitle="Dhaka, Bangladesh"
          />
          <figcaption className="text-center text-sm text-ink-3 pt-2">
            Naznin Hasan Tithy, Mirpur 11, Dhaka, Bangladesh
          </figcaption>
        </figure>

        <div>
          <h2 className="font-display font-medium text-4xl leading-[1.12] m-0 mb-5">
            Design with a marketer's eye
          </h2>
          <p className="text-ink-2 max-w-xl m-0 mb-4">
            <strong className="text-ink font-semibold">
              I'm a graphic designer and digital marketer
            </strong>{' '}
            who bridges visual craft with how people actually discover content online.
            Whether it's a promotional poster, a social media campaign or a full Facebook
            page system, I focus on clarity, balance and purposeful storytelling.
          </p>
          <p className="text-ink-2 max-w-xl m-0">
            Off the design desk, I'm a third-year Honours student in{' '}
            <strong className="text-ink font-semibold">Islamic History and Culture</strong>{' '}
            — visual heritage and narrative context that deepens how I think about meaning,
            symbolism and audience. I also gained project experience as a data annotator
            on the Nimbus Project.
          </p>
          <div className="flex flex-wrap gap-2 mt-6" aria-label="Main design tools">
            {TOOLS.map((tool) => (
              <span
                key={tool}
                className="border border-line-strong rounded-tag px-3.5 py-1.5 text-sm font-medium bg-card text-ink-2"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
