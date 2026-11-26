import { useEffect, useRef, useState } from 'react';
import { NAWAZ_CONTENT, type PageId } from '../data/nawazContent';
import { evaluateScrollReveal } from '../utils/scrollReveal';
import { NawazSignature } from './NawazSignature';
import { WorkCategoryGallery } from './WorkCategoryGallery';

interface WorkPageProps {
  onNavigate: (page: PageId) => void;
}

type CategoryId = (typeof NAWAZ_CONTENT.workPage.categories)[number]['id'];

function getPrefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function WorkPage({ onNavigate }: WorkPageProps) {
  const { categories, creativeShowcase } = NAWAZ_CONTENT.workPage;
  const [selectedCategoryId, setSelectedCategoryId] = useState<CategoryId | null>(null);
  const [creativeBandRevealed, setCreativeBandRevealed] = useState(getPrefersReducedMotion);
  const [titleRevealed, setTitleRevealed] = useState(getPrefersReducedMotion);
  const [statementRevealed, setStatementRevealed] = useState(getPrefersReducedMotion);
  const creativeBandRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const statementRef = useRef<HTMLDivElement | null>(null);
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
    title: string;
  } | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (lightboxImage) {
          setLightboxImage(null);
        } else if (selectedCategoryId) {
          setSelectedCategoryId(null);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxImage, selectedCategoryId]);

  useEffect(() => {
    if (selectedCategoryId) {
      return;
    }

    const reducedMotion = getPrefersReducedMotion();
    if (reducedMotion) {
      setCreativeBandRevealed(true);
      setTitleRevealed(true);
      setStatementRevealed(true);
      return;
    }

    const targets: Array<{
      node: HTMLDivElement | null;
      setter: (revealed: boolean) => void;
    }> = [
      { node: creativeBandRef.current, setter: setCreativeBandRevealed },
      { node: titleRef.current, setter: setTitleRevealed },
      { node: statementRef.current, setter: setStatementRevealed },
    ];

    const observers: IntersectionObserver[] = [];

    for (const { node, setter } of targets) {
      if (!node) continue;
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            setter(
              evaluateScrollReveal({
                isIntersecting: entry.isIntersecting,
                boundingTop: entry.boundingClientRect.top,
              })
            );
          }
        },
        {
          threshold: 0.14,
          rootMargin: '0px 0px -10% 0px',
        }
      );
      observer.observe(node);
      observers.push(observer);
    }

    return () => {
      for (const observer of observers) {
        observer.disconnect();
      }
    };
  }, [selectedCategoryId]);

  const selectedCategory = selectedCategoryId
    ? categories.find((cat) => cat.id === selectedCategoryId) ?? null
    : null;

  const portraitCat = categories[0];
  const eventCat = categories[1];
  const documentaryCat = categories[2];
  const creativeCat = categories[3];

  const openCategory = (id: CategoryId) => {
    setSelectedCategoryId(id);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const closeCategory = () => {
    setLightboxImage(null);
    setSelectedCategoryId(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (selectedCategory) {
    return (
      <WorkCategoryGallery
        category={selectedCategory}
        onBack={closeCategory}
        lightboxImage={lightboxImage}
        onOpenLightbox={setLightboxImage}
        onCloseLightbox={() => setLightboxImage(null)}
      />
    );
  }

  return (
    <section
      aria-label="Nawaz Works"
      className="min-h-screen w-full bg-[#FEF4E4] text-[#313030]"
    >
      <div className="w-full px-[30px] pt-5 pb-20">
        {/* Top-left sticky yellow Back button */}
        <div className="sticky top-5 z-20 w-fit">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex cursor-pointer items-center justify-center rounded-[6px] bg-[#D6B540] px-2.5 py-0.5 text-[22px] leading-tight font-light text-[#313030] shadow-[0_2px_4px_rgba(0,0,0,0.22)] transition-transform duration-200 ease-out hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#313030] motion-reduce:transition-none motion-reduce:hover:scale-100"
          >
            Back
          </button>
        </div>

        {/* Three Horizontal Category Bands stretched end-to-end leaving 30px on both sides */}
        <div className="mt-14 flex flex-col gap-5 md:mt-16">
          {/* Band 1: Dark Charcoal — PORTRAIT PHOTOGRAPHY + Go */}
          <button
            type="button"
            onClick={() => openCategory(portraitCat.id)}
            style={{ fontFamily: 'var(--font-coolvetica)' }}
            className="group flex min-h-[148px] w-full cursor-pointer items-center justify-between gap-6 bg-[#313030] px-5 py-8 text-left text-[#FEF4E4] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.018] focus-visible:scale-[1.018] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#313030] motion-reduce:transition-none motion-reduce:hover:scale-100 md:min-h-[208px] md:px-7 lg:min-h-[216px] lg:px-8"
          >
            <span className="origin-left text-[clamp(1.75rem,6.1vw,90px)] leading-none font-normal tracking-[-0.02em] uppercase transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[0.92] group-focus-visible:scale-[0.92] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
              {portraitCat.title}
            </span>
            <span className="origin-right shrink-0 text-[clamp(1.35rem,2.3vw,34px)] leading-none font-normal transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[0.92] group-focus-visible:scale-[0.92] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
              Go
            </span>
          </button>

          {/* Band 2: Cream — Go (left) + EVENT COVERAGE (right) */}
          <button
            type="button"
            onClick={() => openCategory(eventCat.id)}
            style={{ fontFamily: 'var(--font-coolvetica)' }}
            className="group flex min-h-[140px] w-full cursor-pointer items-center justify-between gap-6 bg-transparent py-8 text-right text-[#313030] transition-opacity duration-200 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#313030] md:min-h-[200px] lg:min-h-[210px]"
          >
            <span className="origin-left shrink-0 text-[clamp(1.35rem,2.3vw,34px)] leading-none font-normal transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[0.94] group-focus-visible:scale-[0.94] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
              Go
            </span>
            <span className="origin-right text-[clamp(1.75rem,6.1vw,90px)] leading-none font-normal tracking-[-0.02em] uppercase transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[0.94] group-focus-visible:scale-[0.94] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
              {eventCat.title}
            </span>
          </button>

          {/* Band 3: Dark Charcoal — DOCUMENTARY & THEATRE + Go */}
          <button
            type="button"
            onClick={() => openCategory(documentaryCat.id)}
            style={{ fontFamily: 'var(--font-coolvetica)' }}
            className="group flex min-h-[148px] w-full cursor-pointer items-center justify-between gap-6 bg-[#313030] px-5 py-8 text-left text-[#FEF4E4] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.018] focus-visible:scale-[1.018] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#313030] motion-reduce:transition-none motion-reduce:hover:scale-100 md:min-h-[208px] md:px-7 lg:min-h-[216px] lg:px-8"
          >
            <span className="origin-left text-[clamp(1.75rem,6.1vw,90px)] leading-none font-normal tracking-[-0.02em] uppercase transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[0.92] group-focus-visible:scale-[0.92] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
              {documentaryCat.title}
            </span>
            <span className="origin-right shrink-0 text-[clamp(1.35rem,2.3vw,34px)] leading-none font-normal transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[0.92] group-focus-visible:scale-[0.92] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
              Go
            </span>
          </button>
        </div>

        {/* Scrolled Section (Desktop - 8): Bidirectional motion-graphic reveal on scroll down & reverse on scroll up */}
        <div
          aria-label="Creative Photography and Philosophy"
          className="mt-28 pt-12 md:mt-36 md:pt-16"
        >
          {/* Band 4: CREATIVE PHOTOGRAPHY + Go with left-to-right clip wipe & reverse */}
          <div ref={creativeBandRef}>
            <div
              className={`transition-[clip-path,opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                creativeBandRevealed
                  ? 'translate-x-0 opacity-100 [clip-path:inset(0_0_0_0)]'
                  : '-translate-x-6 opacity-0 [clip-path:inset(0_100%_0_0)]'
              }`}
            >
              <button
                type="button"
                onClick={() => openCategory(creativeCat.id)}
                style={{ fontFamily: 'var(--font-coolvetica)' }}
                className="group flex min-h-[148px] w-full cursor-pointer items-center justify-between gap-6 bg-[#313030] px-5 py-8 text-left text-[#FEF4E4] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.018] focus-visible:scale-[1.018] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#313030] motion-reduce:transition-none motion-reduce:hover:scale-100 md:min-h-[208px] md:px-7 lg:min-h-[216px] lg:px-8"
              >
                <span className="origin-left text-[clamp(1.75rem,6.1vw,90px)] leading-none font-normal tracking-[-0.02em] uppercase transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[0.92] group-focus-visible:scale-[0.92] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                  {creativeCat.title}
                </span>
                <span className="origin-right shrink-0 text-[clamp(1.35rem,2.3vw,34px)] leading-none font-normal transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[0.92] group-focus-visible:scale-[0.92] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                  Go
                </span>
              </button>
            </div>
          </div>

          {/* Lower split: INFAMOUS / LECTIC (left, #D6B540) + Philosophy & Signature (right) */}
          <div className="mt-14 grid grid-cols-1 items-start gap-12 md:mt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
            {/* Left: Ultra-condensed INFAMOUS / LECTIC masked upward fade + reveal & reverse */}
            <div ref={titleRef}>
              <h2
                style={{ fontFamily: 'var(--font-gondens)' }}
                className="m-0 flex flex-col text-[#D6B540] uppercase select-none"
              >
                <span className="overflow-hidden">
                  <span
                    style={{ fontFamily: 'var(--font-gondens)' }}
                    className={`block text-[120px] leading-[1.85] font-normal tracking-[0.01em] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                      titleRevealed
                        ? 'translate-y-0 opacity-100 delay-75'
                        : 'translate-y-full opacity-0 delay-0'
                    }`}
                  >
                    {creativeShowcase.titleLines[0]}
                  </span>
                </span>
                <span className="-mt-[16px] overflow-hidden">
                  <span
                    style={{ fontFamily: 'var(--font-gondens)' }}
                    className={`block text-[120px] leading-[1.85] font-normal tracking-[0.01em] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                      titleRevealed
                        ? 'translate-y-0 opacity-100 delay-200'
                        : 'translate-y-full opacity-0 delay-0'
                    }`}
                  >
                    {creativeShowcase.titleLines[1]}
                  </span>
                </span>
              </h2>
            </div>

            {/* Right: Right-aligned editorial statement (Geosans Light) + Nawaz signature with fade & motion reveal */}
            <div ref={statementRef} className="lg:max-w-[535px] lg:justify-self-end">
              <p
                className={`text-right text-[15.5px] leading-[1.46] font-light text-[#313030] transition-[transform,opacity,clip-path] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none md:text-[16.5px] ${
                  statementRevealed
                    ? 'translate-y-0 opacity-100 [clip-path:inset(0_0_0_0)] delay-100'
                    : 'translate-y-12 opacity-0 [clip-path:inset(0_0_24%_0)] delay-0'
                }`}
              >
                {creativeShowcase.statement}
              </p>

              <div
                className={`mt-7 flex justify-end transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                  statementRevealed
                    ? 'translate-y-0 opacity-100 delay-250'
                    : 'translate-y-8 opacity-0 delay-0'
                }`}
              >
                <NawazSignature className="h-[36px] w-auto md:h-[42px]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
