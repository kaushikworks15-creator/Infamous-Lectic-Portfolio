import { type FormEvent, useState } from 'react';
import { ArrowLeft, ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { NAWAZ_CONTENT, type PageId } from '../data/nawazContent';
import {
  buildInquirySubmission,
  type ContactValidationErrors,
  hasValidationErrors,
  type InquirySubmission,
  validateContactForm,
} from '../utils/contactValidation';

interface SubPagesProps {
  activePage: Exclude<PageId, 'home'>;
  onNavigate: (page: PageId) => void;
}

export function SubPages({ activePage, onNavigate }: SubPagesProps) {
  const {
    photographer,
    images,
    aboutPage,
    servicesPage,
    testimonialsPage,
    workPage,
    contactPage,
  } = NAWAZ_CONTENT;

  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
    title: string;
  } | null>(null);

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
    <section className="relative z-10 mx-auto min-h-[calc(100vh-88px)] max-w-[1440px] px-6 pt-8 pb-16 md:px-10 lg:px-12">
      <div className="mb-10 flex items-center justify-between border-b border-[#313030]/15 pb-4">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-sm font-light tracking-wide text-[#313030] transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#313030]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>back to landing</span>
        </button>

        <span className="text-xs tracking-[0.16em] text-[#313030]/70 uppercase">
          {photographer.fullName} · {photographer.tagline}
        </span>
      </div>

      {activePage === 'about' && (
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="aspect-[6/5] w-full overflow-hidden bg-[#E7DEC8]">
              <img
                src={images.aboutPortrait.src}
                alt={images.aboutPortrait.alt}
                className="h-full w-full object-cover object-top grayscale"
              />
            </div>
          </div>

          <div className="md:col-span-7">
            <h1
              style={{ fontFamily: 'var(--font-brunson)' }}
              className="text-6xl leading-[0.9] text-[#313030] uppercase md:text-8xl"
            >
              {aboutPage.heading}
            </h1>
            <p className="mt-6 text-xl font-light leading-relaxed text-[#313030]">
              {aboutPage.lead}
            </p>
            <div className="mt-6 max-w-xl space-y-4 text-base font-light leading-relaxed text-[#313030]/85">
              {aboutPage.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-10">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-[#313030] px-6 py-3 text-sm font-light tracking-[0.12em] text-[#313030] lowercase transition-colors hover:bg-[#313030] hover:text-[#FEF4E4]"
              >
                <span>get in touch</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      {activePage === 'services' && (
        <div>
          <h1
            style={{ fontFamily: 'var(--font-brunson)' }}
            className="text-6xl leading-[0.9] text-[#313030] uppercase md:text-8xl"
          >
            {servicesPage.heading}
          </h1>
          <p className="mt-4 text-sm font-light tracking-wide text-[#313030]/75">
            {servicesPage.subtitle}
          </p>

          <div className="mt-12 divide-y divide-[#313030]/20 border-y border-[#313030]/20">
            {servicesPage.items.map((item) => (
              <div
                key={item.number}
                className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-baseline"
              >
                <span className="text-sm font-light text-[#313030]/70 tabular-nums md:col-span-2">
                  {item.number}
                </span>
                <h2 className="text-2xl font-light text-[#313030] md:col-span-4">
                  {item.title}
                </h2>
                <p className="text-base font-light text-[#313030]/85 md:col-span-6">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activePage === 'testimonials' && (
        <div>
          <h1
            style={{ fontFamily: 'var(--font-brunson)' }}
            className="text-6xl leading-[0.9] text-[#313030] uppercase md:text-8xl"
          >
            {testimonialsPage.heading}
          </h1>
          <p className="mt-4 text-sm font-light tracking-wide text-[#313030]/75">
            {testimonialsPage.subtitle}
          </p>

          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
            {testimonialsPage.items.map((item) => (
              <blockquote
                key={item.author}
                className="m-0 border-t border-[#313030]/25 pt-6"
              >
                <p className="text-2xl font-light leading-relaxed text-[#313030]">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-5 text-sm font-light tracking-wide text-[#313030]/75">
                  {item.author}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      )}

      {activePage === 'work' && (
        <div>
          <h1
            style={{ fontFamily: 'var(--font-brunson)' }}
            className="text-6xl leading-[0.9] text-[#313030] uppercase md:text-8xl"
          >
            {workPage.heading}
          </h1>
          <p className="mt-4 text-sm font-light tracking-wide text-[#313030]/75">
            {workPage.subtitle}
          </p>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {workPage.frames.map((frame) => (
              <button
                key={frame.id}
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: frame.image,
                    alt: frame.alt,
                    title: frame.title,
                  })
                }
                className="group cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#313030]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#E7DEC8]">
                  <img
                    src={frame.image}
                    alt={frame.alt}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between border-b border-[#313030]/20 pb-3">
                  <span className="text-xl font-light text-[#313030]">
                    {frame.title}
                  </span>
                  <span className="text-xs tracking-wide text-[#313030]/70">
                    {frame.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {activePage === 'contact' && (
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <h1
              style={{ fontFamily: 'var(--font-brunson)' }}
              className="text-6xl leading-[0.9] text-[#313030] uppercase md:text-8xl"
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
                  className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 bg-[#313030] px-7 py-3 text-sm font-light tracking-[0.12em] text-[#FEF4E4] lowercase transition-opacity hover:opacity-90"
                >
                  <span>send inquiry</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#313030]/85 p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-3xl bg-[#FEF4E4] p-4"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center bg-[#FEF4E4] text-[#313030]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="max-h-[78vh] w-auto object-contain"
            />
            <p className="mt-2 text-sm font-light text-[#313030]">
              {lightboxImage.title}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
