// Copy for the contact page (/contact/). Edit text here, not in the page.
import { site } from './site';
import type { SelectOption } from './types';

export const contactPage = {
  title: `Contact | ${site.name}`,
  description: `Contact ${site.short} in ${site.address.country} about a health programme, proposal or evaluation.`,
  label: 'Contact',
  heading: 'Tell us about your programme.',
  /** Shown with the enquiry form (site.formEnabled). */
  intro:
    'A few lines is enough to start: who funds the work, where it is, the timeline, and the help you need. If you would rather talk, use the phone number on this page.',
  /** Shown while the form is off: the phone is the way in. */
  introPhone:
    'Call us to talk it through: who funds the work, where it is, the timeline, and the help you need.',
  introDirect: 'Call or email us with a few details: where the work is, the timeline, and the help you need.',
  phoneLabel: 'Phone',
  emailLabel: 'Email',
  fields: {
    name: { label: 'Your name' },
    organisation: { label: 'Organisation' },
    email: { label: 'Email address', hint: 'We reply to this address.' },
    phone: { label: 'Phone' },
    topic: {
      label: 'What do you need help with?',
      options: [
        { value: '', label: 'Choose one' },
        { value: 'proposal', label: 'A funding proposal' },
        { value: 'programme', label: 'Programme design or management' },
        { value: 'evaluation', label: 'Monitoring, evaluation or research' },
        { value: 'capacity', label: 'Capacity strengthening' },
        { value: 'other', label: 'Something else' },
      ] satisfies SelectOption[],
    },
    message: {
      label: 'Your message',
      hint: 'The funder, the location, the timeline and what you need.',
    },
  },
  submit: { idle: 'Send enquiry', busy: 'Sending…' },
  status: {
    invalid: (count: number) =>
      `${count === 1 ? 'One answer needs' : `${count} answers need`} attention before we can send this.`,
    sent: 'Thank you. Your enquiry has been sent, and we will reply by email.',
    failed: `Your enquiry could not be sent. Please try again, or call ${site.phone}.`,
  },
  direct: { title: 'Prefer to call?' },
};
