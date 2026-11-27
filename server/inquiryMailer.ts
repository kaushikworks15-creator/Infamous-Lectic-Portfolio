import nodemailer from 'nodemailer';

export const DEFAULT_RECIPIENT_EMAIL = 'kaushikworks15@gmail.com';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export interface InquiryPayload {
  name: string;
  email: string;
  packageInterest: string;
  projectDetails: string;
}

export interface ServerValidationErrors {
  name?: string;
  email?: string;
  projectDetails?: string;
}

export interface EmailSendResult {
  id: string;
  recipient: string;
  provider: 'smtp' | 'resend';
}

export class EmailNotConfiguredError extends Error {
  readonly statusCode = 503;
  constructor(message: string) {
    super(message);
    this.name = 'EmailNotConfiguredError';
  }
}

export class EmailDeliveryError extends Error {
  readonly statusCode = 502;
  constructor(message: string) {
    super(message);
    this.name = 'EmailDeliveryError';
  }
}

export function stripHeaderNewlines(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function validateInquiryPayload(raw: unknown): {
  valid: boolean;
  errors: ServerValidationErrors;
  data?: InquiryPayload;
} {
  const body =
    raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};

  const name = typeof body.name === 'string' ? stripHeaderNewlines(body.name) : '';
  const email =
    typeof body.email === 'string' ? stripHeaderNewlines(body.email) : '';
  const packageInterest =
    typeof body.packageInterest === 'string'
      ? stripHeaderNewlines(body.packageInterest).slice(0, 120) ||
        'Photography Inquiry'
      : 'Photography Inquiry';
  const projectDetails =
    typeof body.projectDetails === 'string' ? body.projectDetails.trim() : '';

  const errors: ServerValidationErrors = {};

  if (!name) {
    errors.name = 'Name is required.';
  } else if (name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  } else if (name.length > 120) {
    errors.name = 'Name must be 120 characters or fewer.';
  }

  if (!email) {
    errors.email = 'Email is required.';
  } else if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address (e.g. name@studio.com).';
  }

  if (!projectDetails) {
    errors.projectDetails = 'Project details are required.';
  } else if (projectDetails.length < 15) {
    errors.projectDetails =
      'Please share a brief overview of your project (at least 15 characters).';
  } else if (projectDetails.length > 4000) {
    errors.projectDetails = 'Project details must be 4000 characters or fewer.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    data: { name, email, packageInterest, projectDetails },
  };
}

export function buildInquiryEmailContent(
  inquiry: InquiryPayload,
  inquiryId: string
): { subject: string; text: string; html: string } {
  const safeName = stripHeaderNewlines(inquiry.name);
  const subject = `New Photography Inquiry (${inquiryId}) from ${safeName}`;

  const text = [
    `Inquiry ID: ${inquiryId}`,
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    `Subject: ${inquiry.packageInterest}`,
    '',
    'Project Details:',
    inquiry.projectDetails,
  ].join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; color: #313030; line-height: 1.5; max-width: 600px;">
      <h2 style="margin: 0 0 12px; font-size: 18px;">New Photography Inquiry</h2>
      <p style="margin: 4px 0;"><strong>Reference:</strong> ${escapeHtml(inquiryId)}</p>
      <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(inquiry.name)}</p>
      <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(inquiry.email)}</p>
      <p style="margin: 4px 0;"><strong>Type:</strong> ${escapeHtml(inquiry.packageInterest)}</p>
      <hr style="border: 0; border-top: 1px solid #ddd; margin: 16px 0;" />
      <p style="margin: 0 0 6px;"><strong>Project Details:</strong></p>
      <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(inquiry.projectDetails)}</p>
    </div>
  `.trim();

  return { subject, text, html };
}

export async function sendInquiryEmail(
  inquiry: InquiryPayload,
  env: Record<string, string | undefined> = process.env
): Promise<EmailSendResult> {
  const recipient = env.CONTACT_RECIPIENT_EMAIL?.trim() || DEFAULT_RECIPIENT_EMAIL;
  const inquiryId = `INQ-${Date.now().toString(36).toUpperCase()}`;
  const { subject, text, html } = buildInquiryEmailContent(inquiry, inquiryId);

  const smtpUser = env.SMTP_USER?.trim();
  const smtpPass = env.SMTP_PASS?.trim();
  const smtpHost = env.SMTP_HOST?.trim() || (smtpUser ? 'smtp.gmail.com' : '');
  const smtpPort = Number(env.SMTP_PORT || '465');
  const smtpFrom = env.SMTP_FROM?.trim() || smtpUser || recipient;

  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number.isFinite(smtpPort) ? smtpPort : 465,
        secure: (Number.isFinite(smtpPort) ? smtpPort : 465) === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"Infamous Lectic Website" <${smtpFrom}>`,
        to: recipient,
        replyTo: `"${stripHeaderNewlines(inquiry.name)}" <${stripHeaderNewlines(inquiry.email)}>`,
        subject,
        text,
        html,
      });

      return { id: inquiryId, recipient, provider: 'smtp' };
    } catch (err) {
      console.error('SMTP inquiry delivery error:', err);
      throw new EmailDeliveryError(
        'Unable to send your inquiry right now. Please try again shortly or email directly.'
      );
    }
  }

  const resendApiKey = env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    const resendFrom =
      env.SMTP_FROM?.trim() || 'Infamous Lectic <onboarding@resend.dev>';
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: resendFrom,
          to: [recipient],
          reply_to: inquiry.email,
          subject,
          text,
          html,
        }),
      });

      if (!response.ok) {
        const detail = await response.text().catch(() => '');
        console.error('Resend API inquiry delivery failed:', response.status, detail);
        throw new EmailDeliveryError(
          'Unable to send your inquiry right now. Please try again shortly or email directly.'
        );
      }

      return { id: inquiryId, recipient, provider: 'resend' };
    } catch (err) {
      if (err instanceof EmailDeliveryError) {
        throw err;
      }
      console.error('Resend inquiry delivery error:', err);
      throw new EmailDeliveryError(
        'Unable to send your inquiry right now. Please try again shortly or email directly.'
      );
    }
  }

  throw new EmailNotConfiguredError(
    'Email delivery is not configured on the server yet. Please configure SMTP_USER and SMTP_PASS (or RESEND_API_KEY) in environment variables.'
  );
}
