// Validation for the enquiry form. Shared by the browser script; the PHP handler on the host
// must apply the same rules. Messages follow one pattern: say what to do, not what went wrong.

export interface Enquiry {
  name: string;
  email: string;
  message: string;
}

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export const MESSAGE_MIN_LENGTH = 20;
const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEnquiry(enquiry: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const name = enquiry.name.trim();
  const email = enquiry.email.trim();
  const message = enquiry.message.trim();

  if (!name) errors.name = 'Enter your name.';

  if (!email) errors.email = 'Enter your email address.';
  else if (!EMAIL_SHAPE.test(email)) errors.email = 'Enter an email address like name@organisation.org.';

  if (!message) errors.message = 'Tell us briefly what you need.';
  else if (message.length < MESSAGE_MIN_LENGTH)
    errors.message = `Add a little more detail (at least ${MESSAGE_MIN_LENGTH} characters).`;

  return errors;
}
