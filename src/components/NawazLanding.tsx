import { NAWAZ_CONTENT, type PageId } from '../data/nawazContent';

interface NawazLandingProps {
  onNavigate: (page: PageId) => void;
}

export function NawazLanding({ onNavigate }: NawazLandingProps) {
  const { photographer, images } = NAWAZ_CONTENT;

  return (
    <section
      aria-label="Nawaz photography portfolio landing"
      className="relative z-10 flex min-h-[calc(100vh-56px)] w-full flex-col justify-center px-2 pt-2 pb-8 md:px-2.5 lg:pt-2 lg:pb-10"
    >
      <div className="flex w-full flex-col gap-10 md:flex-row md:items-end md:justify-between md:gap-6">
        {/* Left column: Stacked NA / WAZ + Infamous Lectic */}
        <div className="ml-[25px] shrink-0 md:self-center md:pt-4 lg:pt-6">
          <h1 className="m-0 flex flex-col select-none">
            <span
              style={{ fontFamily: 'var(--font-brunson)' }}
              className="block text-[clamp(6.5rem,20.55vw,296px)] leading-[0.75] font-normal tracking-[0.015em] text-[#313030] uppercase xl:text-[296px]"
            >
              {photographer.firstLine}
            </span>
            <span
              style={{ fontFamily: 'var(--font-brunson)' }}
              className="mt-[10px] block text-[clamp(8rem,25.69vw,370px)] leading-[0.75] font-normal tracking-[0.015em] text-[#313030] uppercase xl:text-[370px]"
            >
              {photographer.secondLine}
            </span>
          </h1>

          <p className="mt-3 pl-[clamp(0.5rem,1.8vw,26px)] text-[clamp(1.35rem,3.125vw,45px)] leading-tight font-light tracking-[0.22em] text-[#313030] xl:pl-[26px] xl:text-[45px]">
            {photographer.tagline}
          </p>
        </div>

        {/* Right group: Two photos kept in exact same size & staggered layout, positioned at extreme right */}
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:gap-4 md:shrink-0 lg:gap-5">
          {/* Middle-lower column: About me + smaller B&W outdoor photo */}
          <div className="w-full max-w-[320px] sm:w-[22.2vw] sm:max-w-[320px] md:self-end md:pb-2 lg:pb-4">
            <span className="mb-2 block text-lg font-light tracking-[0.02em] text-[#313030] lg:text-[21px]">
              About me
            </span>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              aria-label="Open About me page"
              className="group -m-2 block w-[calc(100%+16px)] cursor-pointer rounded-sm p-2 text-left transition-colors duration-300 ease-out hover:bg-[#313030]/[0.08] focus-visible:bg-[#313030]/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#313030]"
            >
              <div className="aspect-[6/5] w-full overflow-hidden bg-[#E7DEC8]">
                <img
                  src={images.aboutPortrait.src}
                  alt={images.aboutPortrait.alt}
                  className="h-full w-full object-cover object-top grayscale transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
            </button>
          </div>

          {/* Right column: Tall moody studio portrait */}
          <div className="w-full max-w-[360px] sm:w-[22.2vw] sm:max-w-[320px] md:self-start md:pb-24 lg:pb-32">
            <div className="group aspect-[3/5] w-full overflow-hidden bg-[#2B333C]">
              <img
                src={images.heroPortrait.src}
                alt={images.heroPortrait.alt}
                className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
