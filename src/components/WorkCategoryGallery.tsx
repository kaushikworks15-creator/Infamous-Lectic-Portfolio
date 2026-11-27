import { X } from 'lucide-react';
import { NAWAZ_CONTENT } from '../data/nawazContent';

export type WorkCategory = (typeof NAWAZ_CONTENT.workPage.categories)[number];

interface WorkCategoryGalleryProps {
  category: WorkCategory;
  onBack: () => void;
  lightboxImage: { src: string; alt: string; title: string } | null;
  onOpenLightbox: (image: { src: string; alt: string; title: string }) => void;
  onCloseLightbox: () => void;
}

export function WorkCategoryGallery({
  category,
  onBack,
  lightboxImage,
  onOpenLightbox,
  onCloseLightbox,
}: WorkCategoryGalleryProps) {
  const isEvenTitle = category.titleVariant === 'even';

  return (
    <section
      aria-label={category.title}
      className="min-h-screen w-full bg-[#FEF4E4] text-[#313030]"
    >
      {/* Full-width charcoal top bar matching Desktop 4, 5, 6, 7 */}
      <div className="sticky top-0 z-30 h-[58px] w-full bg-[#313030] md:static md:h-[100px]">
        <div className="mx-auto flex h-full max-w-[1440px] items-center px-5 md:px-[7.36%]">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] cursor-pointer items-center text-[19px] leading-none font-light text-[#FEF4E4] transition-opacity duration-200 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FEF4E4] md:min-h-0 md:text-[24px]"
          >
            Back
          </button>
        </div>
      </div>

      {/* Desktop 1440x924 proportional collage stage */}
      <div className="relative mx-auto hidden w-full max-w-[1440px] md:block md:aspect-[1440/924]">
        {category.frames.map((frame) => (
          <button
            key={frame.id}
            type="button"
            aria-label={`View ${frame.title}`}
            onClick={() =>
              onOpenLightbox({
                src: frame.image,
                alt: frame.alt,
                title: frame.title,
              })
            }
            style={{
              left: frame.box.left,
              top: frame.box.top,
              width: frame.box.width,
              height: frame.box.height,
            }}
            className="group absolute cursor-pointer overflow-hidden bg-[#313030]/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#313030]"
          >
            <img
              src={frame.image}
              alt={frame.alt}
              className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </button>
        ))}

        <h1
          style={{
            fontFamily: 'var(--font-coolvetica)',
            left: isEvenTitle ? '6.875%' : '7.222%',
            top: isEvenTitle ? '78.6%' : '76.6%',
          }}
          className="pointer-events-none absolute m-0 flex flex-col text-[#313030] uppercase select-none"
        >
          {isEvenTitle ? (
            <>
              <span className="text-[min(5.28vw,76px)] leading-[0.82] font-normal tracking-[-0.03em]">
                {category.titleLines[0]}
              </span>
              <span className="mt-[0.06em] text-[min(5.28vw,76px)] leading-[0.82] font-normal tracking-[-0.03em]">
                {category.titleLines[1]}
              </span>
            </>
          ) : (
            <>
              <span className="text-[min(6.25vw,90px)] leading-[0.82] font-normal tracking-[-0.025em]">
                {category.titleLines[0]}
              </span>
              <span className="mt-[0.12em] text-[min(3.82vw,55px)] leading-[0.9] font-normal tracking-[-0.02em]">
                {category.titleLines[1]}
              </span>
            </>
          )}
        </h1>
      </div>

      {/* Mobile responsive stack */}
      <div className="flex flex-col gap-5 px-5 pt-7 pb-14 md:hidden">
        <h1
          style={{ fontFamily: 'var(--font-coolvetica)' }}
          className="m-0 flex flex-col text-[#313030] uppercase"
        >
          {isEvenTitle ? (
            <>
              <span className="text-[44px] leading-[0.88] font-normal tracking-[-0.025em]">
                {category.titleLines[0]}
              </span>
              <span className="text-[44px] leading-[0.88] font-normal tracking-[-0.025em]">
                {category.titleLines[1]}
              </span>
            </>
          ) : (
            <>
              <span className="text-[52px] leading-[0.85] font-normal tracking-[-0.02em]">
                {category.titleLines[0]}
              </span>
              <span className="mt-1 text-[32px] leading-[0.92] font-normal tracking-[-0.015em]">
                {category.titleLines[1]}
              </span>
            </>
          )}
        </h1>

        <div className="flex flex-col gap-4">
          {category.frames.map((frame) => (
            <button
              key={frame.id}
              type="button"
              aria-label={`View ${frame.title}`}
              onClick={() =>
                onOpenLightbox({
                  src: frame.image,
                  alt: frame.alt,
                  title: frame.title,
                })
              }
              className="w-full cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#313030]"
            >
              <img
                src={frame.image}
                alt={frame.alt}
                className="h-auto max-h-[460px] w-full object-cover object-top"
              />
            </button>
          ))}
        </div>
      </div>

      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
          onClick={onCloseLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#313030]/90 p-3 sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] max-w-4xl bg-[#FEF4E4] p-2.5 sm:p-4"
          >
            <button
              type="button"
              onClick={onCloseLightbox}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center bg-[#313030] text-[#FEF4E4] shadow-md"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="max-h-[82vh] w-auto object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
