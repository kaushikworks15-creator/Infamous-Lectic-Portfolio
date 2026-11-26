import { type FormEvent, useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioContent';
import {
  buildInquirySubmission,
  type ContactValidationErrors,
  hasValidationErrors,
  type InquirySubmission,
  validateContactForm,
} from '../utils/contactValidation';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  preselectedScope: string;
}

const SCOPE_OPTIONS = [
  'Starter',
  'Professional',
  'Premium',
  'Brand Identity & Visual Systems',
  'Editorial Web Design & Development',
  'Art Direction & Campaign Imagery',
  'Ongoing Creative Direction',
  'General Inquiry',
];

export function ContactSection({ preselectedScope }: ContactSectionProps) {
  const { contactSection, brand } = STUDIO_CONFIG;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [packageInterest, setPackageInterest] = useState(
    preselectedScope || 'Professional'
  );
  const [projectDetails, setProjectDetails] = useState('');
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submittedInquiry, setSubmittedInquiry] =
    useState<InquirySubmission | null>(null);

  useEffect(() => {
    if (preselectedScope) {
      setPackageInterest(preselectedScope);
      setSubmittedInquiry(null);
    }
  }, [preselectedScope]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateContactForm({
      name,
      email,
      packageInterest,
      projectDetails,
    });

    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    const submission = buildInquirySubmission({
      name,
      email,
      packageInterest,
      projectDetails,
    });

    setErrors({});
    setSubmittedInquiry(submission);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setProjectDetails('');
    setErrors({});
    setSubmittedInquiry(null);
  };

  const selectOptions = SCOPE_OPTIONS.includes(packageInterest)
    ? SCOPE_OPTIONS
    : [packageInterest, ...SCOPE_OPTIONS];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 border-b border-[#D6D2C7] py-20 md:scroll-mt-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#57544E] uppercase">
                {contactSection.label}
              </p>
              <h2
                id="contact-heading"
                className="font-display mt-4 text-5xl leading-[0.92] font-semibold tracking-tight text-[#141413] uppercase md:text-7xl"
              >
                {contactSection.heading}
              </h2>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-[#57544E] md:text-base">
                {contactSection.supportingText}
              </p>
            </div>

            <div className="mt-12 space-y-6 border-t border-[#D6D2C7] pt-8">
              <div>
                <p className="text-[11px] font-medium tracking-[0.16em] text-[#57544E] uppercase">
                  Direct Studio Email
                </p>
                <a
                  href={`mailto:${brand.email}`}
                  className="mt-1.5 inline-flex items-center gap-2 text-base font-medium text-[#141413] underline decoration-[#D6D2C7] underline-offset-4 transition-colors hover:decoration-[#141413]"
                >
                  <span>{brand.email}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div>
                <p className="text-[11px] font-medium tracking-[0.16em] text-[#57544E] uppercase">
                  Social Channels
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-6">
                  {brand.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="nav-underline text-xs font-medium tracking-[0.14em] text-[#141413] uppercase"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.08}>
            {submittedInquiry ? (
              <div
                role="status"
                aria-live="polite"
                className="border border-[#141413] bg-[#EDEAE1] p-8 md:p-10"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#141413]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium tracking-[0.16em] text-[#57544E] uppercase">
                      Inquiry Received · {submittedInquiry.id}
                    </p>
                    <h3 className="font-display mt-2 text-3xl font-semibold text-[#141413] uppercase">
                      Thank you, {submittedInquiry.name}.
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#2C2B28]">
                      Your project brief for{' '}
                      <span className="font-semibold">
                        {submittedInquiry.packageInterest}
                      </span>{' '}
                      has been prepared. We will respond to{' '}
                      <span className="font-semibold">
                        {submittedInquiry.email}
                      </span>{' '}
                      within two business days.
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#D6D2C7] pt-5 text-xs text-[#57544E]">
                  <p className="font-medium tracking-[0.12em] uppercase">
                    Submitted Summary
                  </p>
                  <p className="mt-2 leading-relaxed text-[#2C2B28]">
                    {submittedInquiry.projectDetails}
                  </p>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center border border-[#141413] px-6 py-3 text-xs font-medium tracking-[0.14em] text-[#141413] uppercase transition-colors hover:bg-[#141413] hover:text-[#F5F3ED]"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-[#D6D2C7] bg-[#F5F3ED] p-7 md:p-10"
              >
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-medium tracking-[0.16em] text-[#141413] uppercase"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      placeholder="Clara Jensen"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? 'contact-name-error' : undefined
                      }
                      className="mt-2.5 w-full border-b border-[#141413]/35 bg-transparent py-3 text-sm text-[#141413] placeholder:text-[#57544E]/60 focus:border-[#141413] focus:outline-none"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-2 text-xs text-[#991B1B]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-medium tracking-[0.16em] text-[#141413] uppercase"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      placeholder="clara@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'contact-email-error' : undefined
                      }
                      className="mt-2.5 w-full border-b border-[#141413]/35 bg-transparent py-3 text-sm text-[#141413] placeholder:text-[#57544E]/60 focus:border-[#141413] focus:outline-none"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-2 text-xs text-[#991B1B]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-7">
                  <label
                    htmlFor="contact-package"
                    className="block text-[11px] font-medium tracking-[0.16em] text-[#141413] uppercase"
                  >
                    Engagement Scope
                  </label>
                  <select
                    id="contact-package"
                    name="packageInterest"
                    value={packageInterest}
                    onChange={(e) => setPackageInterest(e.target.value)}
                    className="mt-2.5 w-full border-b border-[#141413]/35 bg-[#F5F3ED] py-3 text-sm text-[#141413] focus:border-[#141413] focus:outline-none"
                  >
                    {selectOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-7">
                  <label
                    htmlFor="contact-details"
                    className="block text-[11px] font-medium tracking-[0.16em] text-[#141413] uppercase"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="contact-details"
                    name="projectDetails"
                    rows={4}
                    value={projectDetails}
                    onChange={(e) => {
                      setProjectDetails(e.target.value);
                      if (errors.projectDetails) {
                        setErrors((prev) => ({
                          ...prev,
                          projectDetails: undefined,
                        }));
                      }
                    }}
                    placeholder="Tell us about your organization, timeline, and goals..."
                    aria-invalid={Boolean(errors.projectDetails)}
                    aria-describedby={
                      errors.projectDetails ? 'contact-details-error' : undefined
                    }
                    className="mt-2.5 w-full resize-y border-b border-[#141413]/35 bg-transparent py-3 text-sm text-[#141413] placeholder:text-[#57544E]/60 focus:border-[#141413] focus:outline-none"
                  />
                  {errors.projectDetails && (
                    <p
                      id="contact-details-error"
                      className="mt-2 text-xs text-[#991B1B]"
                    >
                      {errors.projectDetails}
                    </p>
                  )}
                </div>

                <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#57544E]">
                    Typical response within 48 hours.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] cursor-pointer items-center gap-3 bg-[#141413] px-8 py-3.5 text-xs font-medium tracking-[0.16em] text-[#F5F3ED] uppercase transition-colors duration-200 hover:bg-[#2F2E2B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141413]"
                  >
                    <span>Send Inquiry</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
