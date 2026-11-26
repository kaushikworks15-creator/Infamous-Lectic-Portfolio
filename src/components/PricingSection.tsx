import { ArrowUpRight, Check } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioContent';
import { formatCurrency } from '../utils/portfolioFilter';
import { Reveal } from './Reveal';

interface PricingSectionProps {
  onSelectPackage: (packageName: string) => void;
}

export function PricingSection({ onSelectPackage }: PricingSectionProps) {
  const { pricingSection } = STUDIO_CONFIG;

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="scroll-mt-16 border-b border-[#D6D2C7] py-20 md:scroll-mt-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-6 border-b border-[#D6D2C7] pb-10 md:flex-row md:items-end">
          <Reveal>
            <p className="text-xs font-medium tracking-[0.18em] text-[#57544E] uppercase">
              {pricingSection.label}
            </p>
            <h2
              id="pricing-heading"
              className="font-display mt-4 text-5xl leading-[0.95] font-semibold tracking-tight text-[#141413] uppercase md:text-6xl"
            >
              {pricingSection.heading}
            </h2>
          </Reveal>

          <p className="max-w-sm text-sm leading-relaxed text-[#57544E]">
            {pricingSection.subheading}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-3 lg:gap-0 lg:border lg:border-[#D6D2C7]">
          {pricingSection.packages.map((pkg, index) => {
            const isRecommended = Boolean(pkg.recommended);

            return (
              <Reveal
                key={pkg.id}
                delay={index * 0.06}
                className={`flex flex-col justify-between border border-[#D6D2C7] p-8 md:p-10 lg:border-0 ${
                  index < pricingSection.packages.length - 1
                    ? 'lg:border-r lg:border-[#D6D2C7]'
                    : ''
                } ${
                  isRecommended
                    ? 'bg-[#141413] text-[#F5F3ED]'
                    : 'bg-[#F5F3ED] text-[#141413]'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-3xl font-semibold tracking-tight uppercase">
                      {pkg.name}
                    </h3>
                    {isRecommended && (
                      <span className="text-[11px] font-medium tracking-[0.16em] text-[#D6D2C7] uppercase">
                        Recommended
                      </span>
                    )}
                  </div>

                  <div className="mt-6 flex items-baseline gap-2 border-b border-current/15 pb-6">
                    <span className="font-display text-5xl font-semibold tracking-tight tabular-nums">
                      {formatCurrency(pkg.price, pricingSection.currency)}
                    </span>
                    <span
                      className={`text-xs tracking-wide ${
                        isRecommended ? 'text-[#C8C3B8]' : 'text-[#57544E]'
                      }`}
                    >
                      · {pkg.timeline}
                    </span>
                  </div>

                  <p
                    className={`mt-6 text-sm leading-relaxed ${
                      isRecommended ? 'text-[#E3DFD5]' : 'text-[#57544E]'
                    }`}
                  >
                    {pkg.description}
                  </p>

                  <ul className="mt-8 space-y-3.5 text-sm">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isRecommended ? 'text-[#F5F3ED]' : 'text-[#141413]'
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={
                            isRecommended ? 'text-[#F5F3ED]' : 'text-[#2C2B28]'
                          }
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg.name)}
                    className={`inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 border px-6 py-3.5 text-xs font-medium tracking-[0.15em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                      isRecommended
                        ? 'border-[#F5F3ED] bg-[#F5F3ED] text-[#141413] hover:bg-[#E3DFD5] focus-visible:outline-[#F5F3ED]'
                        : 'border-[#141413] bg-transparent text-[#141413] hover:bg-[#141413] hover:text-[#F5F3ED] focus-visible:outline-[#141413]'
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
