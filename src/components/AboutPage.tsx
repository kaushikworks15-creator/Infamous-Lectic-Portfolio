import { NAWAZ_CONTENT, type PageId } from '../data/nawazContent';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { photographer, images, aboutPage } = NAWAZ_CONTENT;

  return (
    <section
      aria-label="About Nawaz"
      className="min-h-screen w-full bg-[#FEF4E4] text-[#313030]"
    >
      <div className="mx-auto max-w-[1440px] px-5 pt-4 pb-12 md:px-10 md:pt-7 lg:px-[72px] lg:pt-9 lg:pb-14">
        {/* Top bar: Yellow Back button (left) & Charcoal Back to Services Page button (right) */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center rounded-[6px] bg-[#D6B540] px-3 py-1 text-[18px] leading-tight font-light text-[#313030] shadow-[0_2px_4px_rgba(0,0,0,0.22)] transition-transform duration-200 ease-out hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#313030] motion-reduce:transition-none motion-reduce:hover:scale-100 md:min-h-0 md:px-2.5 md:py-0.5 md:text-[22px]"
          >
            Back
          </button>

          <button
            type="button"
            onClick={() => onNavigate('services')}
            style={{ fontFamily: 'var(--font-coolvetica)' }}
            className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center rounded-[10px] bg-[#313030] px-4 py-1.5 text-[15px] leading-tight font-normal tracking-[0.02em] whitespace-nowrap text-[#FEF4E4] shadow-[0_2px_5px_rgba(0,0,0,0.28)] transition-transform duration-200 ease-out hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#313030] motion-reduce:transition-none motion-reduce:hover:scale-100 md:min-h-0 md:px-5 md:text-[21px]"
          >
            Back to Services Page
          </button>
        </div>

        {/* 3-Column Editorial Layout on desktop, balanced 2-col on tablet, lead-with-ABOUT stack on mobile */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:mt-9 md:grid-cols-2 md:gap-8 lg:grid-cols-[1.08fr_1.06fr_0.46fr] lg:items-stretch lg:gap-11">
          {/* Left column on desktop (order-2 on mobile so ABOUT leads cleanly) */}
          <div className="order-2 w-full overflow-hidden bg-[#2B333C] md:order-1 lg:h-full">
            <img
              src={images.heroPortrait.src}
              alt={images.heroPortrait.alt}
              className="aspect-[4/4.6] max-h-[420px] h-full w-full object-cover object-top md:aspect-[3/4.2] md:max-h-none lg:aspect-auto"
            />
          </div>

          {/* Middle column: ABOUT heading + bio + B&W photo */}
          <div className="contents md:order-2 md:flex md:flex-col md:justify-between lg:pt-14">
            <div className="order-1 md:order-none">
              <h1
                style={{ fontFamily: 'var(--font-brunson)' }}
                className="m-0 text-[clamp(3.75rem,18vw,5.5rem)] leading-[0.8] font-normal tracking-[0.02em] text-[#313030] uppercase select-none md:text-[clamp(4.5rem,9.4vw,136px)]"
              >
                {aboutPage.heading}
              </h1>

              <p className="mt-3 text-[15.5px] leading-[1.46] font-light text-[#313030] md:mt-3.5 md:text-[17px] md:leading-[1.4]">
                {aboutPage.bioText}
              </p>
            </div>

            <div className="order-3 w-full overflow-hidden bg-[#E7DEC8] md:order-none md:mt-6">
              <img
                src={images.aboutPortrait.src}
                alt={images.aboutPortrait.alt}
                className="aspect-[6/4.4] w-full object-cover object-top grayscale md:aspect-[6/4.6]"
              />
            </div>
          </div>

          {/* Right column: Contact Me (Coolvetica Rg) + contacts (Geosans Light) */}
          <div className="order-4 border-t border-[#313030]/15 pt-5 md:col-span-2 md:pt-6 lg:order-none lg:col-span-1 lg:border-t-0 lg:pt-16">
            <h2
              style={{ fontFamily: 'var(--font-coolvetica)' }}
              className="m-0 text-[clamp(2rem,8.5vw,2.75rem)] leading-[0.94] font-normal tracking-[0.01em] text-[#313030] md:text-[clamp(2.25rem,3.5vw,50px)]"
            >
              {aboutPage.contactHeadingLines[0]}
              <br />
              {aboutPage.contactHeadingLines[1]}
            </h2>

            <div className="mt-3 flex flex-col gap-1 text-[17.5px] leading-[1.38] font-light text-[#313030] md:gap-0.5 md:text-[19px]">
              <a
                href={photographer.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] w-fit items-center transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#313030] md:min-h-0"
              >
                {photographer.instagramHandle}
              </a>
              <a
                href={`mailto:${photographer.email}`}
                className="inline-flex min-h-[40px] w-fit items-center transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#313030] md:min-h-0"
              >
                {photographer.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
