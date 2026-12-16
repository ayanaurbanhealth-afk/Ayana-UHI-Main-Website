// Enquiry form: validates in the browser, then posts with fetch so the page can show the result
// without reloading. Without JavaScript the form still posts normally to the same handler.
// Its messages come from content/pages/contact.yml (form.messages), through the form's
// data-messages attribute.
import { validateEnquiry, type Enquiry, type EnquiryMessages } from '../lib/enquiry';

interface FormMessages extends EnquiryMessages {
  one_problem: string;
  /** With {count} where the number goes. */
  several_problems: string;
  sent: string;
  failed: string;
}

const VALIDATED_FIELDS: (keyof Enquiry)[] = ['name', 'email', 'message'];

export function initEnquiryForm(): void {
  const form = document.querySelector<HTMLFormElement>('[data-enquiry-form]');
  const status = document.querySelector<HTMLElement>('[data-form-status]');
  if (!form || !status || !form.dataset.messages) return;
  const messages = JSON.parse(form.dataset.messages) as FormMessages;
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const buttonLabel = button?.querySelector<HTMLElement>('[data-button-label]');
  const idleLabel = buttonLabel?.textContent ?? '';

  const read = (): Enquiry => {
    const data = new FormData(form);
    return {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      message: String(data.get('message') ?? ''),
    };
  };

  const control = (name: string) =>
    form.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[name="${name}"]`);

  const showFieldError = (name: keyof Enquiry, message: string | undefined) => {
    const input = control(name);
    const error = form.querySelector<HTMLElement>(`[data-field="${name}"] [data-error]`);
    if (!input || !error) return;
    error.textContent = message ?? '';
    if (message) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  };

  const showStatus = (tone: 'error' | 'success', message: string) => {
    status.dataset.tone = tone;
    status.setAttribute('role', tone === 'error' ? 'alert' : 'status');
    status.textContent = message;
    status.hidden = false;
  };

  const setBusy = (busy: boolean) => {
    if (!button || !buttonLabel) return;
    button.disabled = busy;
    button.toggleAttribute('aria-busy', busy);
    buttonLabel.textContent = busy ? (button.dataset.busyLabel ?? idleLabel) : idleLabel;
  };

  // Once a field has shown an error, re-check it as the visitor types so the error clears promptly.
  for (const name of VALIDATED_FIELDS) {
    control(name)?.addEventListener('input', () => {
      if (control(name)?.hasAttribute('aria-invalid'))
        showFieldError(name, validateEnquiry(read(), messages)[name]);
    });
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const errors = validateEnquiry(read(), messages);
    VALIDATED_FIELDS.forEach((name) => showFieldError(name, errors[name]));
    const invalid = VALIDATED_FIELDS.filter((name) => errors[name]);
    if (invalid.length > 0) {
      showStatus(
        'error',
        invalid.length === 1
          ? messages.one_problem
          : messages.several_problems.replace('{count}', String(invalid.length)),
      );
      control(invalid[0])?.focus();
      return;
    }

    setBusy(true);
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      form.reset();
      showStatus('success', messages.sent);
    } catch {
      showStatus('error', messages.failed);
    } finally {
      setBusy(false);
      status.focus();
    }
  });
}
