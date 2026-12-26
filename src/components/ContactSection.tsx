import { useState } from 'react';
import {
  ArrowDownToLine,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import {
  buildMailtoUrl,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/portfolioLogic';

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState<{ mailto: string; name: string } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateContactForm(values);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const mailto = buildMailtoUrl(values, PROFILE.email);
    setSubmitted({ mailto, name: values.name.trim() });
    setValues({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="relative z-10 py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#9b672d]">Contact</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#17181c] sm:text-4xl">
              {PROFILE.contactHeadline}
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#3a3d45]">
              {PROFILE.contactMessage}
            </p>

            <div className="mt-8 space-y-4 border-t border-[#17181c]/12 pt-7 text-sm">
              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  data-cursor="link"
                  className="inline-flex items-center gap-3 text-[#17181c] hover:text-[#154239] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#154239] shrink-0" aria-hidden="true" />
                  <span className="font-mono text-xs sm:text-sm">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  data-cursor="button"
                  className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#17181c]/20 px-2.5 py-1 text-xs font-medium text-[#17181c] hover:bg-[#17181c] hover:text-[#faf8f4] transition-colors whitespace-nowrap"
                >
                  {copiedEmail ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <a
                href={`tel:${PROFILE.phone}`}
                data-cursor="link"
                className="flex items-center gap-3 text-[#17181c] hover:text-[#154239] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#154239] shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs sm:text-sm tabular-nums">{PROFILE.phone}</span>
              </a>

              <div className="flex items-start gap-3 text-[#3a3d45]">
                <MapPin className="mt-0.5 h-4 w-4 text-[#9b672d] shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#17181c]">{PROFILE.location}</p>
                  <p className="mt-0.5 text-xs text-[#50545d]">{PROFILE.relocationNote}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="button"
                className="btn-editorial-secondary inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="button"
                className="btn-editorial-secondary inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="button"
                className="btn-editorial-secondary inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold"
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>LeetCode</span>
              </a>
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                data-cursor="button"
                className="btn-editorial-primary inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold"
              >
                <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>

          {/* Right column: editorial inquiry form */}
          <div className="lg:col-span-7">
            <div className="editorial-panel rounded-[6px] p-6 sm:p-9">
              {submitted ? (
                <div className="space-y-4 py-6" role="status">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] bg-[#154239] text-[#faf8f4]">
                    <Check className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#17181c]">
                    Message drafted for {PROFILE.displayName}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#3a3d45]">
                    Thank you, {submitted.name}. Use the link below to open your email client with your pre-filled message addressed to{' '}
                    <span className="font-mono font-medium text-[#154239]">{PROFILE.email}</span>.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={submitted.mailto}
                      data-cursor="button"
                      className="btn-editorial-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
                    >
                      <span>Open Email Client</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      data-cursor="button"
                      className="btn-editorial-secondary px-5 py-2.5 text-sm font-semibold"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[#17181c]">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => {
                          setValues((v) => ({ ...v, name: e.target.value }));
                          if (errors.name) setErrors((err) => ({ ...err, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="Aarav Sharma"
                        className="mt-2 w-full rounded-[4px] border border-[#17181c]/20 bg-white px-4 py-3 text-sm text-[#17181c] placeholder:text-[#868a93] focus:border-[#154239] focus:outline-none transition-colors"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-[#9e2a2b]" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-[#17181c]">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => {
                          setValues((v) => ({ ...v, email: e.target.value }));
                          if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="you@company.com"
                        className="mt-2 w-full rounded-[4px] border border-[#17181c]/20 bg-white px-4 py-3 text-sm text-[#17181c] placeholder:text-[#868a93] focus:border-[#154239] focus:outline-none transition-colors"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-[#9e2a2b]" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#17181c]">
                      Subject (Optional)
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) => setValues((v) => ({ ...v, subject: e.target.value }))}
                      placeholder="Software Engineer Opportunity"
                      className="mt-2 w-full rounded-[4px] border border-[#17181c]/20 bg-white px-4 py-3 text-sm text-[#17181c] placeholder:text-[#868a93] focus:border-[#154239] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-[#17181c]">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={values.message}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, message: e.target.value }));
                        if (errors.message) setErrors((err) => ({ ...err, message: undefined }));
                      }}
                      aria-invalid={Boolean(errors.message)}
                      placeholder="Share details about the role, project, or collaboration..."
                      className="mt-2 w-full resize-none rounded-[4px] border border-[#17181c]/20 bg-white px-4 py-3 text-sm text-[#17181c] placeholder:text-[#868a93] focus:border-[#154239] focus:outline-none transition-colors"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-[#9e2a2b]" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-[#50545d]">
                      Opens your email client directly with no third-party data storage.
                    </p>
                    <button
                      type="submit"
                      data-cursor="button"
                      className="btn-editorial-primary inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Prepare Email</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
