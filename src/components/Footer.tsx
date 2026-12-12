import { CONTACT_EMAIL, NAV_ITEMS, SOCIAL_LINKS } from '../data/portfolioData';
import { LogoMark } from './Logo';

export function Footer() {
  return (
    <footer className="bg-dark text-dark-text-2 border-t border-[rgba(239,233,222,0.14)] py-6 text-sm">
      <div className="w-[min(1200px,calc(100%-48px))] mx-auto flex flex-wrap gap-x-8 gap-y-3 items-center justify-between">
        <span className="flex items-center gap-3">
          <LogoMark size={30} onDark />
          © {new Date().getFullYear()} Naznin Hasan Tithy. All rights reserved.
        </span>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {NAV_ITEMS.filter((item) => item.id !== 'top').map((item) => (
            <a key={item.id} href={`#${item.id}`} className="hover:text-dark-text transition-colors">
              {item.label}
            </a>
          ))}
          <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-dark-text transition-colors">
            Email
          </a>
          {SOCIAL_LINKS.slice(0, 3).map((link) => (
            <a
              key={link.label}
              href={link.href}
              aria-label={`${link.label} (placeholder)`}
              className="hover:text-dark-text transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <span>Graphic design · Digital marketing · Dhaka, Bangladesh</span>
      </div>
    </footer>
  );
}
