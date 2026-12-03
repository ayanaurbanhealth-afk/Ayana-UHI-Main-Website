// Copy for the contact page (/contact/). Edit text here, not in the page.
import { site } from './site';
import type { SelectOption } from './types';

export const contactPage = {
  title: `Contact | ${site.name}`,
  description: `Send ${site.short} an enquiry about a health programme, proposal or evaluation, or reach us by email or phone in ${site.address.city}.`,
  label: 'Contact',
  heading: 'Tell us about your programme.',
  intro:
    'A few lines is enough to start: who funds the work, where it is, the timeline, and the help you need. If you would rather talk, use the phone number on this page.',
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
    failed: `Your enquiry could not be sent. Please try again, or email ${site.email} directly.`,
  },
  direct: {
    title: 'Prefer to write directly?',
    lines: [site.email, site.phone, site.location],
  },
};
