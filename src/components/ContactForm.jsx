import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_VALUES = {
  name: '',
  email: '',
  message: '',
  // Honeypot field: hidden from real users, bots often fill it automatically.
  website: '',
};

function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name should be at least 2 characters long.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address (for example, name@example.com).';
  }

  if (!values.message.trim()) {
    errors.message = 'Please write a short message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters long.';
  }

  return errors;
}

function ContactForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [feedback, setFeedback] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    // Clear the field error as soon as the user starts fixing it.
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    // Spam check: if the hidden honeypot field has any value, stop silently.
    if (values.website.trim() !== '') {
      setStatus('success');
      setFeedback('Thank you! Your message has been received.');
      setValues(INITIAL_VALUES);
      return;
    }

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('idle');
      setFeedback('');
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.error(
        'EmailJS is not configured. Copy .env.example to .env and set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY.',
      );
      setStatus('error');
      setFeedback(
        'The contact form is temporarily unavailable. Please reach out directly via email or LinkedIn.',
      );
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      // Template variable names below must match the variables in your EmailJS template.
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: values.name.trim(),
          from_email: values.email.trim(),
          message: values.message.trim(),
          reply_to: values.email.trim(),
        },
        { publicKey },
      );

      setStatus('success');
      setFeedback('Message sent! Thank you for reaching out — I will get back to you soon.');
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch (error) {
      console.error('EmailJS submission failed:', error);
      setStatus('error');
      setFeedback(
        'Something went wrong while sending your message. Please try again or reach out via LinkedIn or email.',
      );
    }
  }

  function handleReset() {
    setStatus('idle');
    setFeedback('');
    setErrors({});
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="space-y-5 rounded-xl border border-cyan-glow/35 bg-cyan-glow/10 p-6 text-center"
      >
        <CheckCircle2 size={36} aria-hidden="true" className="mx-auto text-cyan-soft" />
        <div className="space-y-2">
          <h3 className="font-display text-xl font-semibold text-ink-primary">
            Thank you for your message
          </h3>
          <p className="text-sm leading-relaxed text-ink-secondary">{feedback}</p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex min-h-11 items-center justify-center rounded-xl border border-cyan-glow/50 bg-space-900/70 px-5 text-sm font-medium text-cyan-soft transition-colors hover:bg-cyan-glow/15"
        >
          Send another message
        </button>
      </div>
    );
  }

  const inputBaseClass =
    'w-full rounded-xl border bg-space-950/80 px-4 text-base text-ink-primary placeholder:text-ink-muted transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot field hidden from human visitors and assistive technology */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="contact-website">Leave this field blank</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={handleChange}
        />
      </div>

      {/* Name field */}
      <div className="space-y-1.5">
        <label
          htmlFor="contact-name"
          className="block text-sm font-medium text-ink-primary"
        >
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={values.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
          placeholder="Your name"
          className={[
            inputBaseClass,
            'min-h-11',
            errors.name ? 'border-rose-400/80' : 'border-white/15 focus:border-cyan-glow',
          ].join(' ')}
        />
        {errors.name && (
          <p
            id="contact-name-error"
            role="alert"
            className="flex items-center gap-1.5 text-xs font-medium text-rose-300"
          >
            <AlertCircle size={14} aria-hidden="true" className="shrink-0" />
            <span>{errors.name}</span>
          </p>
        )}
      </div>

      {/* Email field */}
      <div className="space-y-1.5">
        <label
          htmlFor="contact-email"
          className="block text-sm font-medium text-ink-primary"
        >
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          value={values.email}
          onChange={handleChange}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
          placeholder="you@example.com"
          className={[
            inputBaseClass,
            'min-h-11',
            errors.email ? 'border-rose-400/80' : 'border-white/15 focus:border-cyan-glow',
          ].join(' ')}
        />
        {errors.email && (
          <p
            id="contact-email-error"
            role="alert"
            className="flex items-center gap-1.5 text-xs font-medium text-rose-300"
          >
            <AlertCircle size={14} aria-hidden="true" className="shrink-0" />
            <span>{errors.email}</span>
          </p>
        )}
      </div>

      {/* Message field */}
      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-ink-primary"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          placeholder="Tell me about the role, internship, or project you have in mind..."
          className={[
            inputBaseClass,
            'py-3',
            errors.message
              ? 'border-rose-400/80'
              : 'border-white/15 focus:border-cyan-glow',
          ].join(' ')}
        />
        {errors.message && (
          <p
            id="contact-message-error"
            role="alert"
            className="flex items-center gap-1.5 text-xs font-medium text-rose-300"
          >
            <AlertCircle size={14} aria-hidden="true" className="shrink-0" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      {/* Submission error feedback */}
      {status === 'error' && feedback && (
        <p
          role="alert"
          aria-live="polite"
          className="flex items-start gap-2 rounded-xl border border-rose-400/40 bg-rose-500/10 p-4 text-sm text-rose-200"
        >
          <AlertCircle size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
          <span>{feedback}</span>
        </p>
      )}

      {/* Submit button */}
      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-cyan-glow px-6 text-sm font-semibold text-space-950 transition-colors hover:bg-cyan-soft disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 size={16} aria-hidden="true" className="motion-safe:animate-spin" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <Send size={16} aria-hidden="true" />
            <span>Send Message</span>
          </>
        )}
      </button>
    </form>
  );
}

export default ContactForm;
