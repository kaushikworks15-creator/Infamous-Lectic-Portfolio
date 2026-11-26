import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioContent';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D6D2C7] bg-[#F5F3ED]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-6 md:h-20 md:px-10 lg:px-14">
        <a
          href="#top"
          className="font-display shrink-0 whitespace-nowrap text-2xl font-semibold tracking-tight text-[#141413] uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141413]"
        >
          {STUDIO_CONFIG.brand.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex lg:gap-9"
        >
          {STUDIO_CONFIG.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-underline shrink-0 whitespace-nowrap py-1 text-[11px] font-medium tracking-[0.16em] text-[#141413] uppercase transition-colors hover:text-[#57544E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141413]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contact"
            className="hidden shrink-0 whitespace-nowrap border border-[#141413] px-5 py-2.5 text-[11px] font-medium tracking-[0.16em] text-[#141413] uppercase transition-colors duration-200 hover:bg-[#141413] hover:text-[#F5F3ED] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141413] md:inline-flex"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center text-[#141413] transition-colors hover:bg-[#EAE6DC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#D6D2C7] bg-[#F5F3ED] px-6 py-8 md:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col divide-y divide-[#D6D2C7]"
          >
            {STUDIO_CONFIG.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex min-h-[48px] items-center justify-between py-3 text-sm font-medium tracking-[0.14em] text-[#141413] uppercase"
              >
                <span>{item.label}</span>
                <span aria-hidden="true" className="text-xs text-[#57544E]">
                  ↗
                </span>
              </a>
            ))}
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="mt-4 flex min-h-[48px] items-center justify-center bg-[#141413] px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#F5F3ED] uppercase"
            >
              Contact
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
