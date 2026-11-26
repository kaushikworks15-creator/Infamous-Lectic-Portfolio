import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioContent';
import {
  formatSlideCounter,
  getWrappedCarouselIndex,
} from '../utils/portfolioFilter';
import { Reveal } from './Reveal';

export function TestimonialsSection() {
  const { testimonialsSection } = STUDIO_CONFIG;
  const [activeIndex, setActiveIndex] = useState(0);

  const items = testimonialsSection.items;
  const activeItem = items[activeIndex];

  const handleStep = (direction: 'prev' | 'next') => {
    setActiveIndex((prev) =>
      getWrappedCarouselIndex(prev, direction, items.length)
    );
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="scroll-mt-16 border-b border-[#D6D2C7] py-20 md:scroll-mt-20 md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="flex flex-col justify-between lg:col-span-4">
            <div>
              <h2
                id="testimonials-heading"
                className="text-xs font-medium tracking-[0.18em] text-[#57544E] uppercase"
              >
                {testimonialsSection.label}
              </h2>
              <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#57544E]">
                {testimonialsSection.disclaimer}
              </p>
            </div>

            <div className="mt-10 flex items-center gap-4 lg:mt-0">
              <button
                type="button"
                onClick={() => handleStep('prev')}
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#D6D2C7] text-[#141413] transition-colors hover:border-[#141413] hover:bg-[#141413] hover:text-[#F5F3ED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => handleStep('next')}
                aria-label="Next testimonial"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#D6D2C7] text-[#141413] transition-colors hover:border-[#141413] hover:bg-[#141413] hover:text-[#F5F3ED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <span
                aria-live="polite"
                className="ml-2 text-xs font-medium tracking-[0.14em] text-[#57544E] tabular-nums"
              >
                {formatSlideCounter(activeIndex, items.length)}
              </span>
            </div>
          </Reveal>

          <div className="lg:col-span-8">
            <blockquote
              key={activeItem.id}
              className="testimonial-fade m-0"
            >
              <p className="font-display text-3xl leading-[1.08] font-medium tracking-[-0.01em] text-[#141413] md:text-5xl lg:text-[3.35rem]">
                &ldquo;{activeItem.quote}&rdquo;
              </p>

              <footer className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-[#D6D2C7] pt-6">
                <div>
                  <p className="text-sm font-semibold tracking-wide text-[#141413]">
                    {activeItem.authorName}
                  </p>
                  <p className="mt-1 text-xs tracking-wide text-[#57544E]">
                    {activeItem.authorRole} · {activeItem.company}
                  </p>
                </div>

                <span className="font-display text-lg font-semibold tracking-[0.16em] text-[#57544E] uppercase">
                  {activeItem.markLabel}
                </span>
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
