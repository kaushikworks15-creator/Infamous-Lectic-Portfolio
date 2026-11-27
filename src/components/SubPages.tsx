import { type FormEvent, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Download } from 'lucide-react';
import { NAWAZ_CONTENT, type PageId } from '../data/nawazContent';

interface SubPagesProps {
  activePage: Exclude<PageId, 'home' | 'about' | 'work' | 'services'>;
  onNavigate: (page: PageId) => void;
}

export function SubPages({ activePage, onNavigate }: SubPagesProps) {
  const {
    photographer,
    testimonialsPage,
    contactPage,
  } = NAWAZ_CONTENT;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectDetails, setProjectDetails] = useState('');
  const instagramLinkRef = useRef<HTMLAnchorElement>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    instagramLinkRef.current?.click();
  };

  return (
    <section className="relative z-10 mx-auto min-h-[calc(100vh-88px)] max-w-[1440px] px-5 pt-4 pb-14 md:px-10 md:pt-8 lg:px-12 lg:pb-16">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-[#313030]/15 pb-3.5 md:mb-10 md:pb-4">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-sm font-light tracking-wide text-[#313030] transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#313030]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>back to landing</span>
        </button>

        <span className="text-[11px] tracking-[0.14em] text-[#313030]/70 uppercase md:text-xs md:tracking-[0.16em]">
          {photographer.fullName} · {photographer.tagline}
        </span>
      </div>

      {activePage === 'testimonials' && (
        <div>
          <h1
            style={{ fontFamily: 'var(--font-brunson)' }}
            className="text-5xl leading-[0.9] text-[#313030] uppercase md:text-8xl"
          >
            {testimonialsPage.heading}
          </h1>
          <p className="mt-3 text-sm font-light tracking-wide text-[#313030]/75 md:mt-4">
            {testimonialsPage.subtitle}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-8 md:mt-12 md:grid-cols-2 md:gap-10">
            {testimonialsPage.items.map((item) => (
              <blockquote
                key={item.author}
                className="m-0 border-t border-[#313030]/25 pt-5 md:pt-6"
              >
                <p className="text-xl leading-relaxed font-light text-[#313030] md:text-2xl">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-4 text-sm font-light tracking-wide text-[#313030]/75 md:mt-5">
                  {item.author}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      )}

      {activePage === 'contact' && (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <h1
              style={{ fontFamily: 'var(--font-brunson)' }}
              className="text-5xl leading-[0.9] text-[#313030] uppercase md:text-8xl"
            >
              {contactPage.heading}
            </h1>
            <p className="mt-4 text-base font-light text-[#313030]/85">
              {contactPage.subtitle}
            </p>
            <a
              href={`mailto:${photographer.email}`}
              className="mt-6 inline-block text-sm font-light underline decoration-[#313030]/40 underline-offset-4 hover:decoration-[#313030]"
            >
              {photographer.email}
            </a>

            <div className="mt-7">
              <div className="relative inline-flex w-full sm:w-auto">
                <span
                  aria-hidden="true"
                  className="animate-rate-card-ring pointer-events-none absolute inset-0 rounded-[4px] border-2 border-[#D6B540]"
                />
                <a
                  href={contactPage.rateCard.href}
                  download={contactPage.rateCard.downloadName}
                  className="group relative inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-[4px] bg-[#D6B540] px-6 py-3 text-sm font-normal tracking-[0.1em] text-[#313030] lowercase shadow-[0_4px_14px_rgba(214,181,64,0.35)] transition-[transform,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:scale-[1.03] hover:bg-[#E5C44E] hover:shadow-[0_8px_22px_rgba(214,181,64,0.5)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#313030] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 sm:w-auto"
                >
                  <span
                    aria-hidden="true"
                    className="animate-rate-card-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#FEF4E4]/55 to-transparent"
                  />
                  <Download
                    className="relative z-10 h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
                    aria-hidden="true"
                  />
                  <span className="relative z-10">{contactPage.rateCard.label}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <div
              role="note"
              style={{ fontFamily: 'var(--font-geosans)' }}
              className="mb-6 border border-[#313030]/25 bg-[#D6B540]/12 px-4 py-3.5 text-sm leading-relaxed font-light text-[#313030]"
            >
              The send inquiry system is temporarily shut off due to technical
              problems. Clicking send inquiry will redirect you to Nawaz&apos;s
              Instagram page (
              <a
                href={photographer.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 transition-opacity hover:opacity-70"
              >
                {photographer.instagramHandle}
              </a>
              ).
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div>
                <label
                  htmlFor="nawaz-contact-name"
                  className="block text-xs tracking-[0.14em] text-[#313030] uppercase"
                >
                  Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="nawaz-contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 w-full border-b border-[#313030]/35 bg-transparent py-2.5 text-base font-light text-[#313030] focus:border-[#313030] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="nawaz-contact-email"
                  className="block text-xs tracking-[0.14em] text-[#313030] uppercase"
                >
                  Email <span aria-hidden="true">*</span>
                </label>
                <input
                  id="nawaz-contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 w-full border-b border-[#313030]/35 bg-transparent py-2.5 text-base font-light text-[#313030] focus:border-[#313030] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="nawaz-contact-details"
                  className="block text-xs tracking-[0.14em] text-[#313030] uppercase"
                >
                  Project Details <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="nawaz-contact-details"
                  rows={4}
                  value={projectDetails}
                  onChange={(e) => setProjectDetails(e.target.value)}
                  className="mt-2 w-full border-b border-[#313030]/35 bg-transparent py-2.5 text-base font-light text-[#313030] focus:border-[#313030] focus:outline-none"
                />
              </div>

              <a
                ref={instagramLinkRef}
                href={photographer.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 bg-[#313030] px-7 py-3 text-sm font-light tracking-[0.12em] text-[#FEF4E4] lowercase transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#313030] sm:w-auto"
              >
                <span>send inquiry</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
