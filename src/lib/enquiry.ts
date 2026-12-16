// Validation for the enquiry form. Shared by the browser script; the PHP handler on the host
// must apply the same rules. The messages are in content/pages/contact.yml (form.messages); they say
// what to do, not what went wrong.

export interface Enquiry {
  name: string;
  email: string;
  message: string;
}

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

/** The field messages from content/pages/contact.yml (form.messages). */
export interface EnquiryMessages {
  name_missing: string;
  email_missing: string;
  email_wrong: string;
  message_missing: string;
  message_too_short: string;
}

export const MESSAGE_MIN_LENGTH = 20;
const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEnquiry(enquiry: Enquiry, messages: EnquiryMessages): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const name = enquiry.name.trim();
  const email = enquiry.email.trim();
  const message = enquiry.message.trim();

  if (!name) errors.name = messages.name_missing;

  if (!email) errors.email = messages.email_missing;
  else if (!EMAIL_SHAPE.test(email)) errors.email = messages.email_wrong;

  if (!message) errors.message = messages.message_missing;
  else if (message.length < MESSAGE_MIN_LENGTH) errors.message = messages.message_too_short;

  return errors;
}
