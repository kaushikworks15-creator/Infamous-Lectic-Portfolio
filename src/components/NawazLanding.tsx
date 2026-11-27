import { NAWAZ_CONTENT, type PageId } from '../data/nawazContent';

interface NawazLandingProps {
  onNavigate: (page: PageId) => void;
}

export function NawazLanding({ onNavigate }: NawazLandingProps) {
  const { photographer, images } = NAWAZ_CONTENT;

  return (
    <section
      aria-label="Nawaz photography portfolio landing"
      className="relative z-10 flex min-h-[calc(100vh-64px)] w-full flex-col justify-center px-5 pt-3 pb-8 md:min-h-[calc(100vh-56px)] md:px-2.5 md:pt-2 md:pb-10"
    >
      <div className="flex w-full flex-col gap-9 md:flex-row md:items-end md:justify-between md:gap-5 lg:gap-6">
        {/* Left column: Stacked NA / WAZ + Infamous Lectic */}
        <div className="shrink-0 md:ml-[25px] md:self-center md:pt-4 lg:pt-6">
          <h1 className="m-0 flex flex-col select-none">
            <span
              style={{ fontFamily: 'var(--font-brunson)' }}
              className="block text-[clamp(5.2rem,26.5vw,8.75rem)] leading-[0.76] font-normal tracking-[0.015em] text-[#313030] uppercase md:text-[clamp(6.5rem,20.55vw,296px)] md:leading-[0.75] xl:text-[296px]"
            >
              {photographer.firstLine}
            </span>
            <span
              style={{ fontFamily: 'var(--font-brunson)' }}
              className="mt-[6px] block text-[clamp(6.4rem,32.5vw,10.75rem)] leading-[0.76] font-normal tracking-[0.015em] text-[#313030] uppercase md:mt-[10px] md:text-[clamp(8rem,25.69vw,370px)] md:leading-[0.75] xl:text-[370px]"
            >
              {photographer.secondLine}
            </span>
          </h1>

          <p className="mt-2.5 pl-1 text-[clamp(1.15rem,5.2vw,1.65rem)] leading-tight font-light tracking-[0.18em] text-[#313030] md:mt-3 md:pl-[clamp(0.5rem,1.8vw,26px)] md:text-[clamp(1.35rem,3.125vw,45px)] md:tracking-[0.22em] xl:pl-[26px] xl:text-[45px]">
            {photographer.tagline}
          </p>
        </div>

        {/* Right group: Two photos kept in staggered editorial pairing on mobile & desktop */}
        <div className="grid grid-cols-[0.94fr_1.06fr] items-end gap-3.5 md:flex md:shrink-0 md:flex-row md:items-end md:gap-4 lg:gap-5">
          {/* Middle-lower column: About me + smaller B&W outdoor photo */}
          <div className="w-full pb-1 md:w-[23.5vw] md:max-w-[320px] md:self-end md:pb-2 lg:w-[22.2vw] lg:pb-4">
            <span className="mb-1.5 block text-[15px] font-light tracking-[0.02em] text-[#313030] md:mb-2 md:text-lg lg:text-[21px]">
              About me
            </span>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              aria-label="Open About me page"
              className="group -m-1.5 block w-[calc(100%+12px)] cursor-pointer rounded-sm p-1.5 text-left transition-colors duration-300 ease-out hover:bg-[#313030]/[0.08] focus-visible:bg-[#313030]/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#313030] md:-m-2 md:w-[calc(100%+16px)] md:p-2"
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
          <div className="mb-5 w-full md:mb-0 md:w-[23.5vw] md:max-w-[320px] md:self-start md:pb-20 lg:w-[22.2vw] lg:pb-32">
            <div className="group aspect-[3/4.8] w-full overflow-hidden bg-[#2B333C] md:aspect-[3/5]">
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
