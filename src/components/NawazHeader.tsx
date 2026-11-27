import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAWAZ_CONTENT, type PageId } from '../data/nawazContent';
import { NawazSignature } from './NawazSignature';

interface NawazHeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function NawazHeader({ activePage, onNavigate }: NawazHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSelect = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="relative z-30 w-full px-5 pt-3 pb-2 md:pl-1.5 md:pr-6 md:pt-1 lg:pr-8">
      <div className="flex w-full items-center justify-between gap-4 md:items-start md:gap-8">
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            handleSelect('home');
          }}
          aria-label="Nawaz — Return to landing page"
          className="inline-flex min-h-[44px] shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#313030] md:min-h-0"
        >
          <NawazSignature className="h-[25px] w-auto" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center justify-end gap-12 pt-2 md:flex md:pt-3 lg:gap-28 xl:gap-44 xl:pr-2"
        >
          {NAWAZ_CONTENT.navigation.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  handleSelect(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className="group nav-underline inline-grid shrink-0 place-items-center whitespace-nowrap py-1 text-lg font-light tracking-[0.04em] text-[#313030] lowercase transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.1] focus-visible:scale-[1.1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#313030] motion-reduce:transition-none motion-reduce:hover:scale-100 lg:text-[21px]"
              >
                <span
                  aria-hidden="true"
                  className="invisible col-start-1 row-start-1 font-semibold select-none"
                >
                  {item.label}
                </span>
                <span className="col-start-1 row-start-1 transition-[font-weight] duration-150 group-hover:font-semibold group-focus-visible:font-semibold">
                  {item.label}
                </span>
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="nawaz-mobile-nav"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-[#313030] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#313030] md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          id="nawaz-mobile-nav"
          aria-label="Mobile navigation"
          className="mt-2 border-y border-[#313030]/20 bg-[#FEF4E4]/98 py-3 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[#313030]/10">
            <button
              type="button"
              onClick={() => handleSelect('about')}
              className="flex min-h-[48px] w-full cursor-pointer items-center justify-between py-2 text-left text-lg font-light tracking-[0.04em] text-[#313030]"
            >
              <span>about me</span>
            </button>
            {NAWAZ_CONTENT.navigation.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[48px] w-full cursor-pointer items-center justify-between py-2 text-left text-lg tracking-[0.04em] text-[#313030] lowercase ${
                    isActive
                      ? 'font-semibold underline decoration-[#313030] underline-offset-4'
                      : 'font-light'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
