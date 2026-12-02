import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import ScrollProgress from './ScrollProgress';
import { NAV_ITEMS, scrollToSection } from '../utils/dataHelpers';

export default function Navbar({ brand = 'PORTFOLIO', activeSection, isScrolled }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const monogram = (brand || 'P').trim().charAt(0).toUpperCase();

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (event, id) => {
    event.preventDefault();
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        isScrolled
          ? 'glass-surface border-b border-[#1E2942]'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <ScrollProgress />
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="group inline-flex items-center gap-3 text-base font-bold tracking-tight text-[#F8FAFC]"
        >
          <span className="font-display inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#A78BFA]/35 bg-[#141D35] text-sm font-bold text-[#A78BFA] transition-colors duration-200 group-hover:border-[#A78BFA] group-hover:bg-[#7657E8] group-hover:text-[#F8FAFC]">
            {monogram}
          </span>
          <span className="font-display">{brand}</span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-[#F8FAFC]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-[#A78BFA]"
                  />
                )}
              </a>
            );
          })}
        </div>

        <div className="flex items-center md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#1E2942] bg-[#0F1629] text-[#F8FAFC] transition-colors hover:border-[#A78BFA]/50"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="glass-surface border-t border-[#1E2942] px-4 py-4 md:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`flex min-h-11 items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#7657E8]/15 text-[#A78BFA]'
                      : 'text-[#94A3B8] hover:bg-[#141D35] hover:text-[#F8FAFC]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-[#A78BFA]" />
                  )}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
