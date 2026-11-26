import { ArrowUp } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioContent';

export function Footer() {
  const { brand, navigation } = STUDIO_CONFIG;

  const scrollToTop = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="bg-[#F5F3ED] py-14 md:py-20">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-10 border-b border-[#D6D2C7] pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-3xl font-semibold tracking-tight text-[#141413] uppercase"
            >
              {brand.name}
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#57544E]">
              {brand.footerSummary}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-medium tracking-[0.16em] text-[#57544E] uppercase">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="nav-underline text-xs font-medium tracking-[0.14em] text-[#141413] uppercase"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="nav-underline text-xs font-medium tracking-[0.14em] text-[#141413] uppercase"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] font-medium tracking-[0.16em] text-[#57544E] uppercase">
              Connect
            </p>
            <a
              href={`mailto:${brand.email}`}
              className="mt-4 block text-sm font-medium text-[#141413] underline decoration-[#D6D2C7] underline-offset-4 hover:decoration-[#141413]"
            >
              {brand.email}
            </a>

            <div className="mt-5 flex flex-wrap items-center gap-5">
              {brand.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="nav-underline text-xs font-medium tracking-[0.14em] text-[#141413] uppercase"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs tracking-wide text-[#57544E]">
            &copy; {brand.copyrightYear} {brand.name}. Editable Sample Creative
            Studio Landing Page.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-xs font-medium tracking-[0.15em] text-[#141413] uppercase transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141413]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
