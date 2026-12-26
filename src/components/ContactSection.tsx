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
          {/* Left column: direct channels & availability */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-cyan-300">Contact</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {PROFILE.contactHeadline}
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-slate-300">
              {PROFILE.contactMessage}
            </p>

            <div className="mt-8 space-y-4 border-t border-white/10 pt-7 text-sm">
              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  data-cursor="link"
                  className="inline-flex items-center gap-3 text-slate-200 hover:text-cyan-300 transition-colors"
                >
                  <Mail className="h-4 w-4 text-cyan-400 shrink-0" aria-hidden="true" />
                  <span className="font-mono text-xs sm:text-sm">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  data-cursor="button"
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/12 px-2.5 py-1 text-xs text-slate-300 hover:border-cyan-400/50 hover:text-white transition-colors whitespace-nowrap"
                >
                  {copiedEmail ? <Check className="h-3.5 w-3.5 text-cyan-300" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <a
                href={`tel:${PROFILE.phone}`}
                data-cursor="link"
                className="flex items-center gap-3 text-slate-200 hover:text-cyan-300 transition-colors"
              >
                <Phone className="h-4 w-4 text-cyan-400 shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs sm:text-sm tabular-nums">{PROFILE.phone}</span>
              </a>

              <div className="flex items-start gap-3 text-slate-300">
                <MapPin className="mt-0.5 h-4 w-4 text-violet-400 shrink-0" aria-hidden="true" />
                <div>
                  <p>{PROFILE.location}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{PROFILE.relocationNote}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="button"
                className="inline-flex items-center gap-2 rounded-lg border border-white/14 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/45 hover:text-white transition-colors"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="button"
                className="inline-flex items-center gap-2 rounded-lg border border-white/14 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/45 hover:text-white transition-colors"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="button"
                className="inline-flex items-center gap-2 rounded-lg border border-white/14 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/45 hover:text-white transition-colors"
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>LeetCode</span>
              </a>
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                data-cursor="button"
                className="inline-flex items-center gap-2 rounded-lg border border-[#00d4ff]/45 bg-[#00d4ff]/12 px-3.5 py-2 text-xs font-semibold text-cyan-200 hover:bg-[#00d4ff]/20 transition-colors"
              >
                <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>

          {/* Right column: validated message form */}
          <div className="lg:col-span-7">
            <div className="panel-glass rounded-2xl p-6 sm:p-8">
              {submitted ? (
                <div className="space-y-4 py-6" role="status">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-400/15 text-cyan-300">
                    <Check className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-white">
                    Message drafted for {PROFILE.displayName}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300">
                    Thank you, {submitted.name}. Click below to launch your email client with your pre-filled message addressed to{' '}
                    <span className="font-mono text-cyan-300">{PROFILE.email}</span>.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={submitted.mailto}
                      data-cursor="button"
                      className="inline-flex items-center gap-2 rounded-lg border border-[#00d4ff]/50 bg-[#00d4ff]/18 px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#00d4ff]/28 transition-colors"
                    >
                      <span>Open Email Client</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      data-cursor="button"
                      className="rounded-lg border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/10 transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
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
                        className="mt-2 w-full rounded-xl border border-white/12 bg-[#070b14] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none transition-colors"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-rose-300" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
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
                        className="mt-2 w-full rounded-xl border border-white/12 bg-[#070b14] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none transition-colors"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-rose-300" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-300">
                      Subject (Optional)
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) => setValues((v) => ({ ...v, subject: e.target.value }))}
                      placeholder="Software Engineer Opportunity"
                      className="mt-2 w-full rounded-xl border border-white/12 bg-[#070b14] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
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
                      className="mt-2 w-full resize-none rounded-xl border border-white/12 bg-[#070b14] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none transition-colors"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-rose-300" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-slate-400">
                      Opens your email client directly with no third-party data storage.
                    </p>
                    <button
                      type="submit"
                      data-cursor="button"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00d4ff] to-[#8b5cf6] px-6 py-3 text-sm font-semibold text-[#05070d] transition-transform hover:scale-[1.02] active:scale-[0.98]"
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
