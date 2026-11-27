import { type FormEvent, useState } from 'react';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { NAWAZ_CONTENT, type PageId } from '../data/nawazContent';
import {
  buildInquirySubmission,
  type ContactValidationErrors,
  hasValidationErrors,
  type InquirySubmission,
  validateContactForm,
} from '../utils/contactValidation';

interface SubPagesProps {
  activePage: Exclude<PageId, 'home' | 'about' | 'work' | 'services'>;
  onNavigate: (page: PageId) => void;
}

export function SubPages({ activePage, onNavigate }: SubPagesProps) {
  const {
    photographer,
    testimonialsPage,
    contactPage,
  } = NAWAZ_CONTENT;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectDetails, setProjectDetails] = useState('');
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submitted, setSubmitted] = useState<InquirySubmission | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm({
      name,
      email,
      packageInterest: 'Photography Inquiry',
      projectDetails,
    });
    if (hasValidationErrors(validation)) {
      setErrors(validation);
      return;
    }
    setErrors({});
    setSubmitted(
      buildInquirySubmission({
        name,
        email,
        packageInterest: 'Photography Inquiry',
        projectDetails,
      })
    );
  };

  return (
    <section className="relative z-10 mx-auto min-h-[calc(100vh-88px)] max-w-[1440px] px-5 pt-4 pb-14 md:px-10 md:pt-8 lg:px-12 lg:pb-16">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-[#313030]/15 pb-3.5 md:mb-10 md:pb-4">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-sm font-light tracking-wide text-[#313030] transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#313030]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>back to landing</span>
        </button>

        <span className="text-[11px] tracking-[0.14em] text-[#313030]/70 uppercase md:text-xs md:tracking-[0.16em]">
          {photographer.fullName} · {photographer.tagline}
        </span>
      </div>

      {activePage === 'testimonials' && (
        <div>
          <h1
            style={{ fontFamily: 'var(--font-brunson)' }}
            className="text-5xl leading-[0.9] text-[#313030] uppercase md:text-8xl"
          >
            {testimonialsPage.heading}
          </h1>
          <p className="mt-3 text-sm font-light tracking-wide text-[#313030]/75 md:mt-4">
            {testimonialsPage.subtitle}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-8 md:mt-12 md:grid-cols-2 md:gap-10">
            {testimonialsPage.items.map((item) => (
              <blockquote
                key={item.author}
                className="m-0 border-t border-[#313030]/25 pt-5 md:pt-6"
              >
                <p className="text-xl leading-relaxed font-light text-[#313030] md:text-2xl">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-4 text-sm font-light tracking-wide text-[#313030]/75 md:mt-5">
                  {item.author}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      )}

      {activePage === 'contact' && (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <h1
              style={{ fontFamily: 'var(--font-brunson)' }}
              className="text-5xl leading-[0.9] text-[#313030] uppercase md:text-8xl"
            >
              {contactPage.heading}
            </h1>
            <p className="mt-4 text-base font-light text-[#313030]/85">
              {contactPage.subtitle}
            </p>
            <a
              href={`mailto:${photographer.email}`}
              className="mt-6 inline-block text-sm font-light underline decoration-[#313030]/40 underline-offset-4 hover:decoration-[#313030]"
            >
              {photographer.email}
            </a>
          </div>

          <div className="md:col-span-7">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="border border-[#313030] p-8"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#313030]" aria-hidden="true" />
                  <div>
                    <p className="text-xs tracking-widest text-[#313030]/70 uppercase">
                      {submitted.id}
                    </p>
                    <h2 className="mt-2 text-2xl font-light text-[#313030]">
                      Thank you, {submitted.name}.
                    </h2>
                    <p className="mt-2 text-sm font-light text-[#313030]/85">
                      Your message has been logged for {submitted.email}.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setName('');
                    setEmail('');
                    setProjectDetails('');
                    setSubmitted(null);
                  }}
                  className="mt-6 min-h-[42px] cursor-pointer border border-[#313030] px-5 py-2 text-xs tracking-widest text-[#313030] lowercase hover:bg-[#313030] hover:text-[#FEF4E4]"
                >
                  send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <label
                    htmlFor="nawaz-contact-name"
                    className="block text-xs tracking-[0.14em] text-[#313030] uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="nawaz-contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    className="mt-2 w-full border-b border-[#313030]/35 bg-transparent py-2.5 text-base font-light text-[#313030] focus:border-[#313030] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-[#8B1E1E]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="nawaz-contact-email"
                    className="block text-xs tracking-[0.14em] text-[#313030] uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="nawaz-contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    className="mt-2 w-full border-b border-[#313030]/35 bg-transparent py-2.5 text-base font-light text-[#313030] focus:border-[#313030] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#8B1E1E]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="nawaz-contact-details"
                    className="block text-xs tracking-[0.14em] text-[#313030] uppercase"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="nawaz-contact-details"
                    rows={4}
                    value={projectDetails}
                    onChange={(e) => {
                      setProjectDetails(e.target.value);
                      if (errors.projectDetails)
                        setErrors((p) => ({ ...p, projectDetails: undefined }));
                    }}
                    className="mt-2 w-full border-b border-[#313030]/35 bg-transparent py-2.5 text-base font-light text-[#313030] focus:border-[#313030] focus:outline-none"
                  />
                  {errors.projectDetails && (
                    <p className="mt-1.5 text-xs text-[#8B1E1E]">
                      {errors.projectDetails}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 bg-[#313030] px-7 py-3 text-sm font-light tracking-[0.12em] text-[#FEF4E4] lowercase transition-opacity hover:opacity-90 sm:w-auto"
                >
                  <span>send inquiry</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
