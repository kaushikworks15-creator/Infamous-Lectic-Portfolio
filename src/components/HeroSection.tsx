import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioContent';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

export function HeroSection() {
  const { hero, brand } = STUDIO_CONFIG;

  return (
    <section
      id="top"
      aria-labelledby="hero-headline"
      className="scroll-mt-16 border-b border-[#D6D2C7] pt-8 pb-14 md:scroll-mt-20 md:pt-16 md:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col justify-between lg:col-span-7 lg:py-4">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#57544E] uppercase">
                {hero.kicker}
              </p>

              <h1
                id="hero-headline"
                className="font-display mt-4 text-[clamp(3.75rem,10vw,8.25rem)] leading-[0.88] font-semibold tracking-[-0.025em] text-[#141413] uppercase md:mt-5"
              >
                {hero.headline}
              </h1>
            </div>

            <div className="mt-7 max-w-xl md:mt-10 lg:mt-16">
              <p className="text-base leading-relaxed text-[#2C2B28] md:text-lg md:leading-[1.65]">
                {hero.description}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 md:mt-10">
                <a
                  href="#contact"
                  className="inline-flex min-h-[48px] w-full items-center justify-between gap-3 bg-[#141413] px-7 py-3.5 text-xs font-medium tracking-[0.15em] text-[#F5F3ED] uppercase transition-colors duration-200 hover:bg-[#2F2E2B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141413] sm:w-auto sm:justify-center"
                >
                  <span>{hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#work"
                  className="inline-flex min-h-[48px] w-full items-center justify-between gap-2 border border-[#141413] px-7 py-3.5 text-xs font-medium tracking-[0.15em] text-[#141413] uppercase transition-colors duration-200 hover:bg-[#EAE6DC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141413] sm:w-auto sm:justify-center"
                >
                  <span>{hero.secondaryCta}</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-8 border-t border-[#D6D2C7] pt-4 text-xs tracking-wide text-[#57544E] md:mt-12 md:pt-5">
                <span>{brand.locationNote}</span>
              </div>
            </div>
          </div>

          <Reveal className="lg:col-span-5" delay={0.08}>
            <EditorialImage
              src={hero.image}
              alt={hero.imageAlt}
              caption={hero.imageCaption}
              aspectClass="aspect-[3/4]"
              className="h-full"
              imgClassName="hover:scale-[1.015]"
              priority
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
