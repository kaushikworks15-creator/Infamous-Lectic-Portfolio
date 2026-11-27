export interface ContactFormInput {
  name: string;
  email: string;
  packageInterest: string;
  projectDetails: string;
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  projectDetails?: string;
}

export interface InquirySubmission {
  id: string;
  name: string;
  email: string;
  packageInterest: string;
  projectDetails: string;
  submittedAtIso: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(
  input: ContactFormInput
): ContactValidationErrors {
  const errors: ContactValidationErrors = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedDetails = input.projectDetails.trim();

  if (!trimmedName) {
    errors.name = 'Name is required.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!trimmedEmail) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address (e.g. name@studio.com).';
  }

  if (!trimmedDetails) {
    errors.projectDetails = 'Project details are required.';
  } else if (trimmedDetails.length < 15) {
    errors.projectDetails =
      'Please share a brief overview of your project (at least 15 characters).';
  }

  return errors;
}

export function hasValidationErrors(errors: ContactValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function buildInquirySubmission(
  input: ContactFormInput,
  now: Date = new Date()
): InquirySubmission {
  return {
    id: `INQ-${now.getTime().toString(36).toUpperCase()}`,
    name: input.name.trim(),
    email: input.email.trim(),
    packageInterest: input.packageInterest || 'General Inquiry',
    projectDetails: input.projectDetails.trim(),
    submittedAtIso: now.toISOString(),
  };
}
