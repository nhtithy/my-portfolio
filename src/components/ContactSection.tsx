import { Download, Mail } from 'lucide-react';
import { CONTACT_EMAIL, RESUME_URL, SOCIAL_LINKS } from '../data/portfolioData';

export function ContactSection() {
  return (
    <section id="contact" className="py-20 lg:py-24 bg-dark text-dark-text">
      <div className="w-[min(1200px,calc(100%-48px))] mx-auto">
        <h2 className="font-display font-medium text-4xl sm:text-5xl lg:text-[56px] leading-[1.1] m-0 mb-4 max-w-[22ch] text-balance">
          Let's make something <span className="text-accent-light">people stop for</span>
        </h2>
        <p className="text-dark-text-2 max-w-xl m-0 mb-8">
          Hiring for a design role, or have a project in mind? Email me your brief — I reply
          with first ideas, honest timelines and a clear next step.
        </p>
        <div className="flex flex-wrap gap-3 mb-10">
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Design opportunity for Naznin Hasan Tithy')}`}
            className="inline-flex items-center gap-2 h-12 px-5 rounded-control bg-dark-text text-dark font-semibold hover:bg-white active:scale-[0.98] transition-[background-color,transform] duration-200"
          >
            <Mail size={18} strokeWidth={1.5} aria-hidden="true" />
            {CONTACT_EMAIL}
          </a>
          <a
            href={RESUME_URL}
            aria-label="Download résumé (placeholder link)"
            className="inline-flex items-center gap-2 h-12 px-5 rounded-control border border-[rgba(239,233,222,0.35)] text-dark-text font-semibold hover:border-dark-text active:scale-[0.98] transition-[border-color,transform] duration-200"
          >
            <Download size={18} strokeWidth={1.5} aria-hidden="true" />
            Download résumé
          </a>
        </div>
        {/* TODO: SOCIAL_LINKS hrefs in portfolioData.ts are placeholders */}
        <nav className="flex flex-wrap gap-6" aria-label="Social profiles (placeholder links)">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              aria-label={`${link.label} (placeholder)`}
              className="text-dark-text-2 font-medium hover:text-dark-text hover:underline underline-offset-4 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
