import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { portfolioData, SocialLinkItem } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  prefilledSubject: string;
  onSelectSocialLink: (link: SocialLinkItem) => void;
}

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  prefilledSubject,
  onSelectSocialLink,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'sent' | 'error' | 'unconfigured'
  >('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedMessage, setCopiedMessage] = useState(false);

  useEffect(() => {
    if (prefilledSubject) {
      setValues((prev) => ({ ...prev, subject: prefilledSubject }));
      setErrors((prev) => ({ ...prev, subject: undefined }));
    }
  }, [prefilledSubject]);

  const emailItem = portfolioData.socialLinks.find((s) => s.id === 'email');
  const githubItem = portfolioData.socialLinks.find((s) => s.id === 'github');
  const linkedinItem = portfolioData.socialLinks.find((s) => s.id === 'linkedin');

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject (at least 3 characters).';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please include a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status !== 'idle') {
      setStatus('idle');
      setStatusMessage('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const endpoint = portfolioData.contact.formEndpoint.trim();
    if (!endpoint) {
      setStatus('unconfigured');
      setStatusMessage(
        'Form validation passed. Live submission is disabled until VITE_FORMSPREE_ENDPOINT (or a backend endpoint) is configured in environment variables.'
      );
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Submission service returned an error.');
      }

      setStatus('sent');
      setStatusMessage('Thank you. Your message has been delivered.');
      setValues({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
      setStatusMessage(
        'Unable to send message right now. Please verify your endpoint configuration or copy your message below.'
      );
    }
  };

  const handleCopyMessage = async () => {
    const formatted = `Name: ${values.name}\nEmail: ${values.email}\nSubject: ${values.subject}\n\n${values.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      setCopiedMessage(false);
    }
  };

  const renderLinkControl = (item: SocialLinkItem | undefined, icon: React.ReactNode) => {
    if (!item) return null;
    if (item.url) {
      const href =
        item.id === 'email' && !item.url.startsWith('mailto:')
          ? `mailto:${item.url}`
          : item.url;
      return (
        <a
          href={href}
          target={item.id === 'email' ? undefined : '_blank'}
          rel={item.id === 'email' ? undefined : 'noopener noreferrer'}
          className="flex min-h-[48px] items-center justify-between rounded-xl border border-white/10 bg-[#111116] px-4 py-3 text-sm text-zinc-200 transition-colors hover:border-amber-400/40 hover:bg-white/[0.04]"
        >
          <span className="flex items-center gap-3">
            {icon}
            <span className="font-medium">{item.label}</span>
          </span>
          <span className="text-xs text-zinc-400">{item.url}</span>
        </a>
      );
    }

    return (
      <button
        type="button"
        onClick={() => onSelectSocialLink(item)}
        className="flex min-h-[48px] w-full items-center justify-between rounded-xl border border-white/10 bg-[#111116] px-4 py-3 text-left text-sm text-zinc-200 transition-colors hover:border-amber-400/40 hover:bg-white/[0.04] focus-visible:outline-2 focus-visible:outline-amber-400"
      >
        <span className="flex items-center gap-3">
          {icon}
          <span className="font-medium">{item.label}</span>
        </span>
        <span className="text-xs text-zinc-500">{item.handle}</span>
      </button>
    );
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-[#0A0A0E] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column — slides in from left */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -72 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="text-xs font-semibold tracking-widest text-amber-400 uppercase">
                Contact
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
                Let&apos;s Build Something Exceptional
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-400">
                Available for web development collaborations, full-stack project discussions, and
                technical conversations around React, Node.js, and Artificial Intelligence.
              </p>

              <div className="mt-8 space-y-3">
                {renderLinkControl(emailItem, <Mail className="h-4 w-4 text-amber-400" />)}
                {renderLinkControl(githubItem, <Github className="h-4 w-4 text-amber-300" />)}
                {renderLinkControl(linkedinItem, <Linkedin className="h-4 w-4 text-yellow-400" />)}
              </div>
            </div>

            <div className="mt-10 flex items-center gap-3 border-t border-white/10 pt-6 text-sm text-zinc-400">
              <MapPin className="h-4 w-4 shrink-0 text-amber-400" />
              <span>
                {portfolioData.personal.university} · {portfolioData.personal.location}
              </span>
            </div>
          </motion.div>

          {/* Right Column: Validated Glassmorphism Form — slides in from right */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 72 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/10 bg-[#111116]/95 p-6 backdrop-blur-xl sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your full name"
                    className={`mt-2 w-full rounded-xl border bg-[#08080B] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-400/60 ${
                      errors.name ? 'border-rose-500/70' : 'border-white/10 focus:border-amber-400'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@domain.com"
                    className={`mt-2 w-full rounded-xl border bg-[#08080B] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-400/60 ${
                      errors.email ? 'border-rose-500/70' : 'border-white/10 focus:border-amber-400'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-subject" className="block text-xs font-medium text-zinc-300">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Project inquiry, collaboration, or question"
                  className={`mt-2 w-full rounded-xl border bg-[#08080B] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-400/60 ${
                    errors.subject ? 'border-rose-500/70' : 'border-white/10 focus:border-amber-400'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Share details about your web application, timeline, or technical goals..."
                  className={`mt-2 w-full resize-y rounded-xl border bg-[#08080B] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-400/60 ${
                    errors.message ? 'border-rose-500/70' : 'border-white/10 focus:border-amber-400'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* Honest Submission Feedback */}
              {status !== 'idle' && statusMessage && (
                <div
                  role="status"
                  className={`mt-5 rounded-xl border p-4 text-xs leading-relaxed sm:text-sm ${
                    status === 'sent'
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                      : status === 'unconfigured'
                        ? 'border-amber-400/40 bg-amber-400/10 text-amber-100'
                        : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {status === 'sent' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <div className="space-y-2">
                      <p>{statusMessage}</p>
                      {(status === 'unconfigured' || status === 'error') && (
                        <div className="flex flex-wrap items-center gap-3 pt-1">
                          <button
                            type="button"
                            onClick={handleCopyMessage}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/15"
                          >
                            <Copy className="h-3.5 w-3.5" />
                            <span>{copiedMessage ? 'Copied to Clipboard' : 'Copy Formatted Message'}</span>
                          </button>
                          {emailItem?.url && (
                            <a
                              href={`mailto:${emailItem.url}?subject=${encodeURIComponent(
                                values.subject
                              )}&body=${encodeURIComponent(
                                `From: ${values.name} (${values.email})\n\n${values.message}`
                              )}`}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-amber-300"
                            >
                              <Mail className="h-3.5 w-3.5" />
                              <span>Open Email Client</span>
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 flex items-center justify-between gap-4">
                <MagneticButton
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 px-6 py-3 text-sm font-semibold text-zinc-950 shadow-[0_8px_28px_-6px_rgba(245,158,11,0.45)] transition-all hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-amber-400"
                >
                  <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                  <Send className="h-4 w-4" />
                </MagneticButton>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
