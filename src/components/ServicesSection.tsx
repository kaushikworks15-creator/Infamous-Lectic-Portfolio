import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioContent';
import { formatCurrency } from '../utils/portfolioFilter';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onSelectServiceInquiry: (serviceTitle: string) => void;
}

export function ServicesSection({
  onSelectServiceInquiry,
}: ServicesSectionProps) {
  const { servicesSection, pricingSection } = STUDIO_CONFIG;
  const [expandedId, setExpandedId] = useState<string | null>(
    servicesSection.items[0]?.id ?? null
  );

  const toggleService = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-16 border-b border-[#D6D2C7] py-20 md:scroll-mt-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.18em] text-[#57544E] uppercase">
              {servicesSection.label}
            </p>
            <h2
              id="services-heading"
              className="font-display mt-4 text-4xl leading-[0.98] font-semibold tracking-tight text-[#141413] uppercase md:text-5xl"
            >
              {servicesSection.heading}
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#57544E] md:text-base">
              {servicesSection.intro}
            </p>
          </Reveal>

          <div className="lg:col-span-8">
            <div className="border-t border-[#D6D2C7]">
              {servicesSection.items.map((service) => {
                const isExpanded = expandedId === service.id;
                const panelId = `service-panel-${service.id}`;

                return (
                  <div
                    key={service.id}
                    className="border-b border-[#D6D2C7] transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => toggleService(service.id)}
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      className="group flex w-full cursor-pointer items-start justify-between gap-6 py-7 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141413] md:py-8"
                    >
                      <div className="flex flex-1 flex-col gap-3 md:flex-row md:items-baseline md:gap-8">
                        <span className="font-sans text-xs font-medium tracking-[0.14em] text-[#57544E] tabular-nums">
                          {service.number}
                        </span>
                        <div className="flex-1">
                          <h3 className="font-display text-2xl font-semibold tracking-tight text-[#141413] uppercase transition-transform duration-200 group-hover:translate-x-1 md:text-3xl">
                            {service.title}
                          </h3>
                          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#57544E]">
                            {service.shortDescription}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-5 pt-1">
                        <span className="hidden text-xs font-medium tracking-[0.08em] text-[#141413] tabular-nums sm:inline">
                          From {formatCurrency(service.startingPrice, pricingSection.currency)}
                        </span>
                        <span
                          aria-hidden="true"
                          className="inline-flex h-9 w-9 items-center justify-center border border-[#D6D2C7] text-[#141413] transition-colors group-hover:border-[#141413] group-hover:bg-[#141413] group-hover:text-[#F5F3ED]"
                        >
                          {isExpanded ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </span>
                      </div>
                    </button>

                    {isExpanded && (
                      <div
                        id={panelId}
                        className="pb-8 md:pl-12"
                      >
                        <div className="grid grid-cols-1 gap-6 border-t border-[#E4E0D6] pt-6 md:grid-cols-12">
                          <div className="md:col-span-7">
                            <p className="text-[11px] font-medium tracking-[0.16em] text-[#57544E] uppercase">
                              Scope &amp; Deliverables
                            </p>
                            <ul className="mt-3 space-y-2 text-sm text-[#2C2B28]">
                              {service.deliverables.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2.5"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1 w-1 shrink-0 bg-[#141413]"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex flex-col justify-between gap-5 md:col-span-5">
                            <div className="space-y-3 text-sm">
                              <div>
                                <p className="text-[11px] font-medium tracking-[0.16em] text-[#57544E] uppercase">
                                  Typical Timeline
                                </p>
                                <p className="mt-1 font-medium text-[#141413]">
                                  {service.timeline}
                                </p>
                              </div>
                              <div>
                                <p className="text-[11px] font-medium tracking-[0.16em] text-[#57544E] uppercase">
                                  Starting Investment
                                </p>
                                <p className="mt-1 font-medium text-[#141413] tabular-nums">
                                  From{' '}
                                  {formatCurrency(
                                    service.startingPrice,
                                    pricingSection.currency
                                  )}
                                </p>
                              </div>
                              <div>
                                <p className="text-[11px] font-medium tracking-[0.16em] text-[#57544E] uppercase">
                                  Suited For
                                </p>
                                <p className="mt-1 text-[#57544E]">
                                  {service.idealFor}
                                </p>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => onSelectServiceInquiry(service.title)}
                              className="inline-flex min-h-[42px] w-fit items-center gap-2 border-b border-[#141413] pb-1 text-xs font-medium tracking-[0.14em] text-[#141413] uppercase transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141413]"
                            >
                              <span>Inquire about {service.number}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
