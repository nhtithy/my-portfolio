import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '../data/portfolioData';

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('main section[id]');
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            if (id) setActiveSection(id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-outline">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-12 h-20 flex items-center justify-between gap-gutter-md">
          <a
            href="#home"
            className="inline-flex items-center gap-gutter-sm group focus-visible:outline-2 focus-visible:outline-primary rounded-sm shrink-0"
            aria-label="Naznin Hasan Tithy Home"
          >
            <span className="w-10 h-10 rounded-full bg-ink text-on-ink flex items-center justify-center font-display font-bold text-base tracking-tight transition-colors duration-state-change group-hover:bg-primary group-hover:text-on-primary shrink-0">
              NT
            </span>
            <span className="hidden sm:inline font-headline text-headline-sm text-on-background tracking-tight whitespace-nowrap">
              Naznin Tithy
            </span>
          </a>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-lg">
            {NAV_ITEMS.map((item) => {
              const isCurrent = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`font-label text-label-md transition-colors duration-state-change hover:text-accent-ink whitespace-nowrap shrink-0 ${
                    isCurrent ? 'text-accent-ink' : 'text-on-surface-muted'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap shrink-0"
            >
              <span>Let&apos;s Talk</span>
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface text-on-surface border border-outline hover:border-ink transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                menu
              </span>
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-drawer-title"
          className="fixed inset-0 z-50 flex justify-end bg-ink/50"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div className="bg-background text-on-background border-l border-outline p-gutter-lg w-80 max-w-full min-h-screen flex flex-col shadow-2xl">
            <div className="flex items-center justify-between pb-gutter-md border-b border-outline">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-8 h-8 rounded-full bg-ink text-on-ink flex items-center justify-center font-display font-bold text-sm">
                  NT
                </span>
                <h2 id="mobile-drawer-title" className="font-headline text-headline-sm text-on-background">
                  Menu
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface text-on-surface border border-outline hover:border-ink transition-colors"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <nav className="py-gutter-lg flex flex-col gap-gutter-md" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setDrawerOpen(false)}
                  className={`font-headline text-headline-md py-1 transition-colors hover:text-accent-ink ${
                    activeSection === item.id ? 'text-accent-ink' : 'text-on-background'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-gutter-md border-t border-outline">
                <a
                  href="#contact"
                  onClick={() => setDrawerOpen(false)}
                  className="w-full inline-flex items-center justify-center px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors"
                >
                  <span>Let&apos;s Talk</span>
                </a>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
