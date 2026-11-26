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
      <div className="mx-auto max-w-[1440px] px-6 pt-7 pb-14 md:px-14 lg:px-[72px] lg:pt-9">
        {/* Top bar: Yellow Back button (left) & Charcoal Back to Services Page button (right) */}
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex cursor-pointer items-center justify-center rounded-[6px] bg-[#D6B540] px-2.5 py-0.5 text-[22px] leading-tight font-light text-[#313030] shadow-[0_2px_4px_rgba(0,0,0,0.22)] transition-transform duration-200 ease-out hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#313030] motion-reduce:transition-none motion-reduce:hover:scale-100"
          >
            Back
          </button>

          <button
            type="button"
            onClick={() => onNavigate('services')}
            style={{ fontFamily: 'var(--font-coolvetica)' }}
            className="inline-flex cursor-pointer items-center justify-center rounded-[10px] bg-[#313030] px-5 py-1.5 text-[18px] leading-tight font-normal tracking-[0.02em] text-[#FEF4E4] shadow-[0_2px_5px_rgba(0,0,0,0.28)] transition-transform duration-200 ease-out hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#313030] motion-reduce:transition-none motion-reduce:hover:scale-100 md:text-[21px]"
          >
            Back to Services Page
          </button>
        </div>

        {/* 3-Column Editorial Layout matching Desktop - 2 */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:mt-9 lg:grid-cols-[1.08fr_1.06fr_0.46fr] lg:items-stretch lg:gap-11">
          {/* Left column: Tall moody studio portrait */}
          <div className="w-full overflow-hidden bg-[#2B333C] lg:h-full">
            <img
              src={images.heroPortrait.src}
              alt={images.heroPortrait.alt}
              className="aspect-[3/4.5] h-full w-full object-cover object-top lg:aspect-auto"
            />
          </div>

          {/* Middle column: ABOUT heading (Brunson) + bio (Geosans Light) + B&W photo */}
          <div className="flex flex-col justify-between lg:pt-14">
            <div>
              <h1
                style={{ fontFamily: 'var(--font-brunson)' }}
                className="m-0 text-[clamp(4.5rem,9.4vw,136px)] leading-[0.8] font-normal tracking-[0.02em] text-[#313030] uppercase select-none"
              >
                {aboutPage.heading}
              </h1>

              <p className="mt-3.5 text-[16px] leading-[1.4] font-light text-[#313030] md:text-[17px]">
                {aboutPage.bioText}
              </p>
            </div>

            <div className="mt-6 w-full overflow-hidden bg-[#E7DEC8]">
              <img
                src={images.aboutPortrait.src}
                alt={images.aboutPortrait.alt}
                className="aspect-[6/4.6] w-full object-cover object-top grayscale"
              />
            </div>
          </div>

          {/* Right column: Contact Me (Coolvetica Rg) + contacts (Geosans Light) */}
          <div className="lg:pt-16">
            <h2
              style={{ fontFamily: 'var(--font-coolvetica)' }}
              className="m-0 text-[clamp(2.25rem,3.5vw,50px)] leading-[0.94] font-normal tracking-[0.01em] text-[#313030]"
            >
              {aboutPage.contactHeadingLines[0]}
              <br />
              {aboutPage.contactHeadingLines[1]}
            </h2>

            <div className="mt-3 flex flex-col gap-0.5 text-[18px] leading-[1.38] font-light text-[#313030] md:text-[19px]">
              <a
                href={`tel:${photographer.phone.replace(/\s+/g, '')}`}
                className="w-fit transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#313030]"
              >
                {photographer.phone}
              </a>
              <a
                href={photographer.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#313030]"
              >
                {photographer.instagramHandle}
              </a>
              <a
                href={`mailto:${photographer.email}`}
                className="w-fit transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#313030]"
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
