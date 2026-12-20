import { useRef } from 'react';
import { Download, ExternalLink, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { useReveal } from '../hooks/useReveal';
import ContactForm from './ContactForm';
import GlassCard from './GlassCard';
import SectionHeading from './SectionHeading';

// Return true only when a value is present and not a "TODO" placeholder.
function isConfigured(value) {
  return Boolean(value) && !String(value).trim().toUpperCase().startsWith('TODO');
}

// Inline brand icons because lucide-react v1.x removed deprecated brand icons.
function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

function EmailIcon() {
  return <Mail size={20} aria-hidden="true" />;
}

function Contact() {
  const sectionRef = useRef(null);
  useReveal(sectionRef);

  const hasResume = isConfigured(profile.resumePath);
  const emailValue = profile.links?.email;
  const emailHref = isConfigured(emailValue)
    ? emailValue.startsWith('mailto:')
      ? emailValue
      : `mailto:${emailValue}`
    : '';

  const contactLinks = [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      displayValue: isConfigured(profile.links?.linkedin)
        ? 'Connect on LinkedIn'
        : profile.links?.linkedin,
      href: profile.links?.linkedin,
      isExternal: true,
      Icon: LinkedInIcon,
      accent: 'text-cyan-soft',
    },
    {
      id: 'github',
      label: 'GitHub',
      displayValue: isConfigured(profile.links?.github)
        ? 'View repositories on GitHub'
        : profile.links?.github,
      href: profile.links?.github,
      isExternal: true,
      Icon: GitHubIcon,
      accent: 'text-purple-soft',
    },
    {
      id: 'email',
      label: 'Email',
      displayValue: emailValue,
      href: emailHref,
      isExternal: false,
      Icon: EmailIcon,
      accent: 'text-gold-star',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 w-full py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="contact-heading"
          eyebrow="Contact"
          title="Get in Touch"
          description="Interested in an internship, entry-level role, or collaboration? Send a message below or connect through LinkedIn, GitHub, or email."
        />

        {/* Stacked on mobile, 2 balanced columns on md, 5/7 split on lg */}
        <div className="grid gap-8 md:grid-cols-2 md:items-start lg:grid-cols-12 lg:gap-12">
          {/* Contact links column (no phone number shown) */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            {contactLinks.map(({ id, label, displayValue, href, isExternal, Icon, accent }) => {
              const configured = isConfigured(href);

              return (
                <GlassCard key={id} data-reveal="card" padding="compact" className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-space-900/80 ${accent}`}
                  >
                    <Icon />
                  </span>

                  <div className="min-w-0 flex-1 space-y-1">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                      {label}
                    </h3>

                    {configured ? (
                      <a
                        href={href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        aria-label={
                          isExternal
                            ? `${label}: ${displayValue} (opens in a new tab)`
                            : `Send an email to ${displayValue}`
                        }
                        className="inline-flex min-h-11 max-w-full min-w-0 items-center gap-1.5 text-sm font-medium text-ink-primary underline decoration-cyan-glow/40 underline-offset-4 transition-colors hover:text-cyan-soft sm:text-base"
                      >
                        <span className="min-w-0 [overflow-wrap:anywhere]">{displayValue}</span>
                        {isExternal && (
                          <ExternalLink size={14} aria-hidden="true" className="shrink-0" />
                        )}
                      </a>
                    ) : (
                      <p className="text-sm text-ink-muted [overflow-wrap:anywhere]">
                        {displayValue}
                      </p>
                    )}
                  </div>
                </GlassCard>
              );
            })}
            {/* Downloadable Resume PDF card (hidden when unavailable) */}
            {hasResume && (
              <GlassCard data-reveal="card" padding="compact" className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-glow/30 bg-cyan-glow/10 text-cyan-soft"
                >
                  <Download size={20} />
                </span>

                <div className="min-w-0 flex-1 space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
                    Resume
                  </h3>

                  <a
                    href={profile.resumePath}
                    download="Vishnu_V_B_Resume.pdf"
                    aria-label={`Download ${profile.name}'s resume as PDF`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-cyan-glow px-4 text-sm font-semibold text-space-950 transition-colors hover:bg-cyan-soft"
                  >
                    <Download size={16} aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </GlassCard>
            )}
          </div>

          {/* Contact form column */}
          <GlassCard data-reveal="card" glow="cyan" className="lg:col-span-7">
            <ContactForm />
          </GlassCard>
        </div>
      </div>
    </section>
  );
}

export default Contact;
