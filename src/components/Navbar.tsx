import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, RESUME_URL } from '../data/portfolioData';

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-bg border-b border-line">
      <div className="w-[min(1200px,calc(100%-48px))] mx-auto flex items-center gap-6 h-16 relative">
        <a href="#top" className="flex items-center gap-3 mr-auto" aria-label="Naznin Hasan Tithy — home">
          <span
            aria-hidden="true"
            className="w-9 h-9 rounded-tag bg-accent text-white grid place-items-center font-display font-semibold text-[15px]"
          >
            NT
          </span>
          <span className="hidden sm:block font-display font-semibold text-[17px] leading-tight">
            Naznin Hasan Tithy
            <small className="block font-body font-normal text-[13px] text-ink-2">
              Graphic designer · Dhaka
            </small>
          </span>
        </a>

        <nav aria-label="Primary">
          <ul
            id="navLinks"
            className={`${
              open ? 'flex' : 'hidden'
            } md:flex flex-col md:flex-row absolute md:static top-full left-0 right-0 md:right-auto bg-bg border-b md:border-0 border-line p-6 md:p-0 gap-4 md:gap-6 list-none m-0`}
          >
            {NAV_ITEMS.filter((item) => item.id !== 'top').map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="font-medium text-[15px] text-ink-2 hover:text-ink transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={RESUME_URL}
          aria-label="Download résumé (placeholder link)"
          className="inline-flex items-center gap-2 h-9 px-4 rounded-control bg-accent text-white font-semibold text-[15px] hover:bg-accent-hover active:scale-[0.98] transition-[background-color,transform] duration-200"
        >
          <Download size={18} strokeWidth={1.5} aria-hidden="true" />
          Résumé
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="navLinks"
          aria-label="Toggle navigation menu"
          className="md:hidden w-10 h-10 grid place-items-center rounded-control border border-line-strong bg-card text-ink"
        >
          {open ? (
            <X size={20} strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}
