import { ArrowRight } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioContent';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

export function AboutSection() {
  const { aboutSection } = STUDIO_CONFIG;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 border-b border-[#D6D2C7] py-20 md:scroll-mt-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <EditorialImage
              src={aboutSection.image}
              alt={aboutSection.imageAlt}
              aspectClass="aspect-[3/4]"
              imgClassName="hover:scale-[1.015]"
            />
          </Reveal>

          <Reveal className="lg:col-span-7 lg:pt-4" delay={0.08}>
            <p className="text-xs font-medium tracking-[0.18em] text-[#57544E] uppercase">
              {aboutSection.label}
            </p>

            <h2
              id="about-heading"
              className="font-display mt-4 text-5xl leading-[0.94] font-semibold tracking-tight text-[#141413] md:text-7xl"
            >
              {aboutSection.heading}
            </h2>

            <p className="mt-8 max-w-2xl text-lg leading-relaxed font-medium text-[#141413] md:text-xl md:leading-[1.55]">
              {aboutSection.leadParagraph}
            </p>

            <div className="mt-6 max-w-2xl space-y-4 text-sm leading-relaxed text-[#57544E] md:text-base md:leading-[1.7]">
              {aboutSection.bodyParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-12 border-t border-[#D6D2C7] pt-8">
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
                {aboutSection.stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-4xl font-semibold tracking-tight text-[#141413] tabular-nums md:text-5xl">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-xs tracking-wide text-[#57544E]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-[11px] tracking-wide text-[#57544E]">
                {aboutSection.statsDisclaimer}
              </p>
            </div>

            <div className="mt-10">
              <a
                href="#contact"
                className="inline-flex min-h-[48px] items-center gap-3 border border-[#141413] px-7 py-3.5 text-xs font-medium tracking-[0.15em] text-[#141413] uppercase transition-colors duration-200 hover:bg-[#141413] hover:text-[#F5F3ED] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141413]"
              >
                <span>{aboutSection.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
