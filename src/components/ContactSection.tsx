import { useState, type FormEvent } from 'react';
import { CONTACT_EMAIL, SOCIAL_LINKS } from '../data/portfolioData';

type FeedbackState =
  | { type: 'error'; message: string }
  | { type: 'success'; subject: string }
  | null;

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState<FeedbackState>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setFeedback({
        type: 'error',
        message: 'Please complete your name, email address, subject, and message before continuing.',
      });
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      setFeedback({
        type: 'error',
        message: 'Please enter a valid email address so I can reply to you.',
      });
      return;
    }

    setFeedback({
      type: 'success',
      subject: trimmedSubject,
    });
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-section-lg">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-16 items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase tracking-widest text-accent-ink">
              Get in Touch
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-background text-balance">
              Let&apos;s Create Something Amazing Together.
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Have a creative idea or a project in mind? Let&apos;s connect and turn your ideas into something meaningful.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md bg-surface border border-outline rounded-xl p-gutter-lg">
            <div className="flex items-center gap-gutter-md">
              <span className="w-10 h-10 rounded-full bg-surface-muted text-on-surface flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  person
                </span>
              </span>
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-on-surface-muted">Name</span>
                <span className="font-headline text-headline-sm text-on-surface">
                  Naznin Hasan Tithy
                </span>
              </div>
            </div>

            <div className="flex items-center gap-gutter-md">
              <span className="w-10 h-10 rounded-full bg-surface-muted text-on-surface flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  mail
                </span>
              </span>
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-on-surface-muted">Email</span>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-body text-body-md text-accent-ink hover:underline break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-gutter-md">
              <span className="w-10 h-10 rounded-full bg-surface-muted text-on-surface flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  location_on
                </span>
              </span>
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-on-surface-muted">Location</span>
                <span className="font-body text-body-md text-on-surface">Dhaka, Bangladesh</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase text-on-surface-muted">
              Connect Online (Editable Links)
            </span>
            <div className="flex flex-wrap gap-gutter-sm">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-surface border border-outline font-label text-label-md text-on-surface hover:border-primary hover:text-accent-ink transition-colors whitespace-nowrap shrink-0"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-surface border border-outline rounded-xl p-gutter-xl">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Full Name</span>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-gutter-md py-3 rounded bg-background text-on-surface border border-outline font-body text-body-md placeholder:text-on-surface-muted focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Email Address</span>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined absolute left-3 text-on-surface-muted text-lg pointer-events-none"
                  >
                    mail
                  </span>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    inputMode="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-gutter-md py-3 rounded bg-background text-on-surface border border-outline font-body text-body-md placeholder:text-on-surface-muted focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface">Subject</span>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Project inquiry, collaboration, or hello"
                className="w-full px-gutter-md py-3 rounded bg-background text-on-surface border border-outline font-body text-body-md placeholder:text-on-surface-muted focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface">Message</span>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me a little about what you are looking to create..."
                className="w-full px-gutter-md py-3 rounded bg-background text-on-surface border border-outline font-body text-body-md placeholder:text-on-surface-muted focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            {feedback && (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-lg p-gutter-md font-body text-body-sm ${
                  feedback.type === 'error'
                    ? 'bg-error text-on-error'
                    : 'bg-primary-soft text-on-primary-soft'
                }`}
              >
                {feedback.type === 'error' ? (
                  feedback.message
                ) : (
                  <>
                    Your message is validated! Because this is a static portfolio preview without a connected email backend, please email{' '}
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(feedback.subject)}`}
                      className="underline font-semibold"
                    >
                      {CONTACT_EMAIL}
                    </a>{' '}
                    directly to send your note.
                  </>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Send Message</span>
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  send
                </span>
              </button>

              <span className="font-body text-body-sm text-on-surface-muted">
                Static preview form · Direct email:{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent-ink hover:underline">
                  {CONTACT_EMAIL}
                </a>
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
