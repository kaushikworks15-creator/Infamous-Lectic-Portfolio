import { STUDIO_CONFIG } from '../data/studioContent';
import { Reveal } from './Reveal';

export function ProcessSection() {
  const { processSection } = STUDIO_CONFIG;

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="scroll-mt-16 border-b border-[#D6D2C7] py-20 md:scroll-mt-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.18em] text-[#57544E] uppercase">
            {processSection.label}
          </p>
          <h2
            id="process-heading"
            className="font-display mt-4 text-4xl leading-[0.96] font-semibold tracking-tight text-[#141413] uppercase md:text-5xl"
          >
            {processSection.heading}
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-8">
          {processSection.steps.map((step, index) => (
            <Reveal
              key={step.number}
              delay={index * 0.06}
              className="border-t border-[#141413] pt-6"
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-xs font-medium tracking-[0.14em] text-[#57544E] tabular-nums">
                  {step.number}
                </span>
                <span className="text-[11px] tracking-wide text-[#57544E]">
                  {step.duration}
                </span>
              </div>

              <h3 className="font-display mt-5 text-3xl font-semibold tracking-tight text-[#141413] uppercase">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#57544E]">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
