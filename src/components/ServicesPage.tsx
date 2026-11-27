import { useEffect, useRef, useState } from 'react';
import { NAWAZ_CONTENT, type PageId } from '../data/nawazContent';
import {
  computeScrollProgress,
  sliceScrollProgress,
} from '../utils/scrollReveal';
import { BackgroundBrushMarks } from './BackgroundBrushMarks';

interface ServicesPageProps {
  onNavigate: (page: PageId) => void;
}

function getPrefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const { items, documentaryItem, moreSoonLines, extrasCard } =
    NAWAZ_CONTENT.servicesPage;

  const initialProgress = getPrefersReducedMotion() ? 1 : 0;
  const [scrollState, setScrollState] = useState({
    doc: initialProgress,
    more: initialProgress,
    extras: initialProgress,
  });

  const docCardRef = useRef<HTMLDivElement | null>(null);
  const moreHeadingRef = useRef<HTMLDivElement | null>(null);
  const extrasCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = getPrefersReducedMotion();
    if (reduced) {
      setScrollState({ doc: 1, more: 1, extras: 1 });
      return;
    }

    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const vh = window.innerHeight || 900;

      const docTop = docCardRef.current?.getBoundingClientRect().top ?? vh;
      const moreTop = moreHeadingRef.current?.getBoundingClientRect().top ?? vh;
      const extrasTop =
        extrasCardRef.current?.getBoundingClientRect().top ?? vh;

      const nextDoc = computeScrollProgress({
        boundingTop: docTop,
        viewportHeight: vh,
        startRatio: 0.98,
        endRatio: 0.56,
      });
      const nextMore = computeScrollProgress({
        boundingTop: moreTop,
        viewportHeight: vh,
        startRatio: 0.98,
        endRatio: 0.64,
      });
      const nextExtras = computeScrollProgress({
        boundingTop: extrasTop,
        viewportHeight: vh,
        startRatio: 0.98,
        endRatio: 0.52,
      });

      setScrollState((prev) => {
        if (
          Math.abs(prev.doc - nextDoc) < 0.004 &&
          Math.abs(prev.more - nextMore) < 0.004 &&
          Math.abs(prev.extras - nextExtras) < 0.004
        ) {
          return prev;
        }
        return { doc: nextDoc, more: nextMore, extras: nextExtras };
      });
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const docEased = sliceScrollProgress(scrollState.doc, 0, 1);
  const moreLine1 = sliceScrollProgress(scrollState.more, 0.0, 0.72);
  const moreLine2 = sliceScrollProgress(scrollState.more, 0.14, 0.86);
  const moreLine3 = sliceScrollProgress(scrollState.more, 0.28, 1.0);
  const extrasEased = sliceScrollProgress(scrollState.extras, 0, 1);
  const extrasBodyEased = sliceScrollProgress(scrollState.extras, 0.18, 1.0);

  const docTitle = `${documentaryItem.titleLines[0]} ${documentaryItem.titleLines[1]}`;

  return (
    <section
      aria-label="Photography Services"
      className="relative min-h-screen w-full overflow-x-clip bg-[#FEF4E4] text-[#313030]"
    >
      <BackgroundBrushMarks />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pt-0 pb-16 md:px-10 lg:px-[75px] lg:pt-[27px] lg:pr-[85px] lg:pb-24">
        {/* Sticky cream bar on mobile/tablet so Back never covers scrolled card text; sticky floating Back + 80px SERVICES on desktop */}
        <div className="sticky top-0 z-30 -mx-5 flex items-center justify-between border-b border-[#313030]/10 bg-[#FEF4E4]/95 px-5 py-3 backdrop-blur-xs md:-mx-10 md:px-10 lg:top-[27px] lg:mx-0 lg:w-fit lg:border-b-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex h-[36px] min-w-[64px] shrink-0 cursor-pointer items-center justify-center rounded-[6px] bg-[#D6B540] px-2.5 text-[18px] leading-none font-light text-[#313030] shadow-[0_2px_4px_rgba(0,0,0,0.22)] transition-transform duration-200 ease-out hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#313030] motion-reduce:transition-none motion-reduce:hover:scale-100 lg:h-[32px] lg:w-[64px] lg:px-0 lg:text-[22px]"
          >
            Back
          </button>

          <h1
            style={{ fontFamily: 'var(--font-brunson)' }}
            className="m-0 pt-[2px] text-right text-[42px] leading-[0.78] font-normal tracking-normal text-[#313030] uppercase md:text-[56px] lg:hidden"
          >
            SERVICES
          </h1>
        </div>

        <div className="-mt-[32px] hidden justify-end lg:flex">
          <h1
            style={{ fontFamily: 'var(--font-brunson)' }}
            className="m-0 pt-[2px] text-right text-[80px] leading-[0.78] font-normal tracking-normal text-[#313030] uppercase"
          >
            SERVICES
          </h1>
        </div>

        {/* First Fold: 2x2 Dark Charcoal Services Grid matching Desktop 9 */}
        <div className="mt-5 grid grid-cols-1 gap-5 md:mt-8 md:grid-cols-2 md:gap-7 lg:mt-[134px] lg:gap-x-[51px] lg:gap-y-[50px]">
          {items.map((item) => {
            const fullTitle = `${item.titleLines[0]} ${item.titleLines[1]}`;
            return (
              <article
                key={item.id}
                className="group flex min-h-[245px] flex-col justify-between bg-[#313030] px-5 pt-4 pb-4 text-[#FEF4E4] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.018] motion-reduce:transition-none motion-reduce:hover:scale-100 md:min-h-[290px] lg:min-h-[351px] lg:px-[22px] lg:pt-[16px] lg:pb-[15px]"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h2
                      style={{ fontFamily: 'var(--font-coolvetica)' }}
                      className="m-0 flex origin-top-left flex-col text-[clamp(2rem,3.6vw,52px)] leading-[0.9] font-normal tracking-[-0.025em] text-[#FEF4E4] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[0.92] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    >
                      <span>{item.titleLines[0]}</span>
                      <span>{item.titleLines[1]}</span>
                    </h2>

                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      aria-label={`Inquire about ${fullTitle}`}
                      className="relative inline-flex h-[44px] w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#FEF4E4] text-[#313030] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-110 hover:rotate-90 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#FEF4E4] motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:hover:rotate-0"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute h-[22px] w-[4.5px] bg-[#313030]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute h-[4.5px] w-[22px] bg-[#313030]"
                      />
                    </button>
                  </div>

                  <p className="mt-[21px] max-w-[375px] origin-top-left whitespace-pre-line text-[16px] leading-[1.24] font-light text-[#FEF4E4] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[0.94] motion-reduce:transition-none motion-reduce:group-hover:scale-100 md:text-[17.5px]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex origin-bottom-right items-baseline justify-end gap-2.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[0.92] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                  <span className="text-[26px] leading-none font-light text-[#FEF4E4] md:text-[30px]">
                    Starting
                  </span>
                  <span
                    style={{ fontFamily: 'var(--font-coolvetica)' }}
                    className="text-[46px] leading-[0.82] font-normal tracking-[-0.02em] text-[#FEF4E4] md:text-[52px]"
                  >
                    {item.price}
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Scrolled Section (Desktop - 10): Smart-Animate bidirectional scroll reveal & reverse */}
        <div
          aria-label="Documentary Photography and Additional Extras"
          className="mt-12 grid grid-cols-1 items-start gap-7 pt-2 md:mt-20 md:grid-cols-2 lg:mt-36 lg:gap-x-[51px] lg:gap-y-12 lg:pt-10"
        >
          {/* Left Column: Documentary Photography card + MORE SERVICES SOON . */}
          <div>
            <div ref={docCardRef}>
              <article
                style={{
                  opacity: docEased,
                  transform: `translate3d(0, ${(1 - docEased) * 96}px, 0) scale(${0.93 + docEased * 0.07})`,
                }}
                className="group flex min-h-[245px] flex-col justify-between bg-[#313030] px-5 pt-4 pb-4 text-[#FEF4E4] will-change-transform transition-[transform,scale,opacity] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.018] motion-reduce:transition-none motion-reduce:hover:scale-100 md:min-h-[290px] lg:min-h-[351px] lg:px-[22px] lg:pt-[16px] lg:pb-[18px]"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h2
                      style={{ fontFamily: 'var(--font-coolvetica)' }}
                      className="m-0 flex origin-top-left flex-col text-[clamp(2rem,3.6vw,52px)] leading-[0.9] font-normal tracking-[-0.025em] text-[#FEF4E4] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[0.92] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    >
                      <span>{documentaryItem.titleLines[0]}</span>
                      <span>{documentaryItem.titleLines[1]}</span>
                    </h2>

                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      aria-label={`Inquire about ${docTitle}`}
                      className="relative inline-flex h-[44px] w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#FEF4E4] text-[#313030] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-110 hover:rotate-90 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#FEF4E4] motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:hover:rotate-0"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute h-[22px] w-[4.5px] bg-[#313030]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute h-[4.5px] w-[22px] bg-[#313030]"
                      />
                    </button>
                  </div>

                  <p className="mt-[21px] max-w-[360px] origin-top-left text-[16px] leading-[1.24] font-light text-[#FEF4E4] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[0.94] motion-reduce:transition-none motion-reduce:group-hover:scale-100 md:text-[17.5px]">
                    {documentaryItem.description}
                  </p>
                </div>

                <div className="mt-6 flex origin-bottom-right items-baseline justify-end transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[0.92] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                  <span
                    style={{ fontFamily: 'var(--font-coolvetica)' }}
                    className="text-[46px] leading-[0.82] font-normal tracking-[-0.02em] text-[#FEF4E4] md:text-[52px]"
                  >
                    {documentaryItem.price}
                  </span>
                </div>
              </article>
            </div>

            <div ref={moreHeadingRef} className="mt-8 md:mt-10 lg:mt-[55px]">
              <h2
                style={{ fontFamily: 'var(--font-coolvetica)' }}
                className="m-0 flex flex-col text-[#141414] uppercase select-none"
              >
                <span className="overflow-hidden">
                  <span
                    style={{
                      opacity: moreLine1,
                      transform: `translate3d(0, ${(1 - moreLine1) * 100}%, 0)`,
                    }}
                    className="block text-[clamp(2.85rem,13vw,4.5rem)] leading-[0.84] font-normal tracking-[-0.03em] will-change-transform transition-[transform,opacity] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:text-[clamp(2.85rem,5.8vw,92px)] lg:text-[clamp(3.2rem,6.4vw,92px)]"
                  >
                    {moreSoonLines[0]}
                  </span>
                </span>
                <span className="overflow-hidden">
                  <span
                    style={{
                      opacity: moreLine2,
                      transform: `translate3d(0, ${(1 - moreLine2) * 100}%, 0)`,
                    }}
                    className="block text-[clamp(2.85rem,13vw,4.5rem)] leading-[0.84] font-normal tracking-[-0.03em] will-change-transform transition-[transform,opacity] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:text-[clamp(2.85rem,5.8vw,92px)] lg:text-[clamp(3.2rem,6.4vw,92px)]"
                  >
                    {moreSoonLines[1]}
                  </span>
                </span>
                <span className="overflow-hidden">
                  <span
                    style={{
                      opacity: moreLine3,
                      transform: `translate3d(0, ${(1 - moreLine3) * 100}%, 0)`,
                    }}
                    className="block text-[clamp(2.85rem,13vw,4.5rem)] leading-[0.84] font-normal tracking-[-0.03em] will-change-transform transition-[transform,opacity] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:text-[clamp(2.85rem,5.8vw,92px)] lg:text-[clamp(3.2rem,6.4vw,92px)]"
                  >
                    {moreSoonLines[2]}
                  </span>
                </span>
              </h2>
            </div>
          </div>

          {/* Right Column: Tall Additional Services and Extras card */}
          <div ref={extrasCardRef}>
            <article
              style={{
                opacity: extrasEased,
                transform: `translate3d(0, ${(1 - extrasEased) * 116}px, 0) scale(${0.93 + extrasEased * 0.07})`,
              }}
              className="group min-h-0 bg-[#313030] px-5 pt-4 pb-6 text-[#FEF4E4] will-change-transform transition-[transform,scale,opacity] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.018] motion-reduce:transition-none motion-reduce:hover:scale-100 lg:min-h-[778px] lg:px-[22px] lg:pt-[18px] lg:pb-[32px]"
            >
              <h2
                style={{ fontFamily: 'var(--font-coolvetica)' }}
                className="m-0 flex origin-top-left flex-col text-[clamp(2rem,3.6vw,52px)] leading-[0.9] font-normal tracking-[-0.025em] text-[#FEF4E4] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[0.92] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              >
                <span>{extrasCard.titleLines[0]}</span>
                <span>{extrasCard.titleLines[1]}</span>
              </h2>

              <p
                style={{
                  opacity: extrasBodyEased,
                  transform: `translate3d(0, ${(1 - extrasBodyEased) * 28}px, 0)`,
                }}
                className="mt-5 max-w-[395px] origin-top-left text-[15.5px] leading-[1.32] font-light text-[#FEF4E4] will-change-transform transition-[transform,scale,opacity] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[0.94] motion-reduce:transition-none motion-reduce:group-hover:scale-100 md:text-[17px] md:leading-[1.24] lg:mt-[34px]"
              >
                {extrasCard.description}
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
