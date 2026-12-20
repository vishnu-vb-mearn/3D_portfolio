import { useState } from 'react';
import GlassCard from '../components/GlassCard';
import SectionHeading from '../components/SectionHeading';
import { siteInfo, socialLinks } from '../data/portfolioData';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [statusMessage, setStatusMessage] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    // Placeholder handler until a real email/form backend is connected.
    setStatusMessage(
      'TODO: Connect a form service (e.g., Formspree, EmailJS, or your API) to actually send messages.',
    );
  }

  return (
    <div className="space-y-12">
      <SectionHeading
        level={1}
        eyebrow="Contact"
        title="Get in Touch"
        description={siteInfo.availability}
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Direct contact links */}
        <div className="space-y-4 lg:col-span-5">
          {socialLinks.map((item) => (
            <GlassCard key={item.id} className="space-y-2">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-soft">
                {item.label}
              </h2>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  className="inline-flex min-h-11 items-center text-base font-medium text-ink-primary underline decoration-cyan-glow/50 underline-offset-4 hover:text-cyan-soft"
                >
                  {item.handle}
                </a>
              ) : (
                <p className="text-sm text-ink-muted">{item.handle}</p>
              )}
            </GlassCard>
          ))}
        </div>

        {/* Accessible contact form */}
        <GlassCard glow="cyan" className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block text-sm font-medium text-ink-primary"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                className="min-h-11 w-full rounded-xl border border-white/15 bg-space-950/80 px-4 text-base text-ink-primary placeholder:text-ink-muted focus:border-cyan-glow"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block text-sm font-medium text-ink-primary"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="min-h-11 w-full rounded-xl border border-white/15 bg-space-950/80 px-4 text-base text-ink-primary placeholder:text-ink-muted focus:border-cyan-glow"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm font-medium text-ink-primary"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project or opportunity..."
                className="w-full rounded-xl border border-white/15 bg-space-950/80 px-4 py-3 text-base text-ink-primary placeholder:text-ink-muted focus:border-cyan-glow"
              />
            </div>

            <button
              type="submit"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-cyan-glow px-6 text-sm font-semibold text-space-950 transition-colors hover:bg-cyan-soft sm:w-auto"
            >
              Send Message
            </button>

            {statusMessage && (
              <p
                role="status"
                aria-live="polite"
                className="rounded-xl border border-gold-star/40 bg-gold-star/10 p-4 text-sm text-gold-star"
              >
                {statusMessage}
              </p>
            )}
          </form>
        </GlassCard>
      </div>
    </div>
  );
}

export default Contact;
