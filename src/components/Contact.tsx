import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Send, SendHorizontal } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { profile, socials } from '../data/content';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initial: FormState = { name: '', email: '', subject: '', message: '' };

function validate(values: FormState): Partial<Record<keyof FormState, string>> {
  const errors: Partial<Record<keyof FormState, string>> = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter your name (at least 2 characters).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (values.subject.trim().length < 3) errors.subject = 'Please add a short subject.';
  if (values.message.trim().length < 10) errors.message = 'Please write a message of at least 10 characters.';
  return errors;
}

const inputClass = (hasError: boolean) =>
  `w-full rounded-2xl border bg-white px-4.5 py-3.5 text-[15px] text-zinc-900 placeholder:text-zinc-400 transition-all dark:bg-white/5 dark:text-white dark:placeholder:text-zinc-500 ${
    hasError
      ? 'border-red-400 focus:border-red-500'
      : 'border-zinc-300 focus:border-accent dark:border-white/15 dark:focus:border-accent-bright'
  }`;

export default function Contact() {
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const update = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setSent(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate(values);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    // No backend is configured yet — compose the message in the
    // visitor's email client instead of faking a successful send.
    // See README.md ("Connecting the contact form") to wire a real
    // endpoint such as Formspree or Web3Forms.
    const subject = encodeURIComponent(values.subject.trim());
    const body = encodeURIComponent(`Hi Junel,\n\n${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const fieldError = (field: keyof FormState) =>
    errors[field] ? (
      <p className="mt-1.5 text-sm text-red-500" role="alert">
        {errors[field]}
      </p>
    ) : null;

  const inputStyle = { paddingLeft: '1.125rem', paddingRight: '1.125rem' } as const;

  return (
    <section id="contact" className="scroll-mt-24 bg-white/60 py-20 dark:bg-white/[0.015] lg:py-28" aria-label="Contact Junel Azares">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Have a project or idea"
          accent="in mind?"
          description="Let's connect and explore how business analysis and technology can create meaningful solutions."
        />

        <div className="grid gap-5 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="group relative h-full overflow-hidden rounded-3xl bg-zinc-950 p-7 text-white shadow-carddark sm:p-8">
              <div className="bg-dots absolute inset-0 opacity-50" aria-hidden="true" />
              <div className="absolute -bottom-16 -right-16 h-52 w-52 rounded-full bg-accent/35 blur-3xl" aria-hidden="true" />
              <div className="relative flex h-full flex-col">
                <h3 className="font-display text-2xl font-extrabold tracking-tight">Let&apos;s work together</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  Whether it&apos;s a requirements problem, a messy process, or a system that needs designing — I&apos;d
                  love to hear about it.
                </p>

                <div className="mt-8 space-y-4 text-sm">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-accent-bright">
                      <Mail size={17} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wider text-zinc-400">Email me at</p>
                      <p className="truncate font-semibold">{profile.email}</p>
                    </div>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition-all hover:border-accent hover:text-accent-bright"
                      aria-label="Copy email address"
                      title={copied ? 'Copied!' : 'Copy email'}
                    >
                      {copied ? <Check size={15} className="text-green-400" /> : <Copy size={15} />}
                    </button>
                  </div>
                  <AnimatePresence>{copied && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="pl-[3.25rem] text-xs font-medium text-green-400"
                      role="status"
                    >
                      Email copied to clipboard
                    </motion.p>
                  )}</AnimatePresence>

                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-accent-bright">
                      <MapPin size={17} />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-zinc-400">Location</p>
                      <p className="font-semibold">{profile.location}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-auto pt-10">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">Find me online</p>
                  <div className="flex gap-2.5">
                    <a
                      href={socials.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-zinc-200 transition-all hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-white"
                      aria-label="GitHub (opens in new tab)"
                    >
                      <Github size={18} />
                    </a>
                    <a
                      href={socials.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-zinc-200 transition-all hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-white"
                      aria-label="LinkedIn (opens in new tab)"
                    >
                      <Linkedin size={18} />
                    </a>
                    <a
                      href={`mailto:${profile.email}`}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-zinc-200 transition-all hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-white"
                      aria-label={`Email ${profile.email}`}
                    >
                      <Mail size={18} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="h-full rounded-3xl border border-zinc-200 bg-white p-6 shadow-card dark:border-white/10 dark:bg-coal dark:shadow-none sm:p-8"
              aria-label="Contact form"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                    Your name <span className="text-accent" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Full name"
                    value={values.name}
                    onChange={update('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={inputClass(Boolean(errors.name))}
                    style={inputStyle}
                  />
                  <span id="error-name">{fieldError('name')}</span>
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                    Email address <span className="text-accent" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={update('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={inputClass(Boolean(errors.email))}
                    style={inputStyle}
                  />
                  <span id="error-email">{fieldError('email')}</span>
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-subject" className="mb-2 block text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                  Subject <span className="text-accent" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="e.g. Business analysis project inquiry"
                  value={values.subject}
                  onChange={update('subject')}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  className={inputClass(Boolean(errors.subject))}
                  style={inputStyle}
                />
                <span id="error-subject">{fieldError('subject')}</span>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                  Message <span className="text-accent" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project, idea, or opportunity…"
                  value={values.message}
                  onChange={update('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={`${inputClass(Boolean(errors.message))} resize-y`}
                  style={inputStyle}
                />
                <span id="error-message">{fieldError('message')}</span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-display text-sm font-bold text-white shadow-pop transition-all hover:-translate-y-0.5 hover:bg-accent-deep"
                >
                  Send Message <Send size={16} />
                </button>
                <p className="max-w-xs text-xs leading-relaxed text-zinc-400 dark:text-zinc-500">
                  No backend is connected yet — submitting opens your email client with the message pre-filled to{' '}
                  {profile.email}. See README to connect a real form endpoint.
                </p>
              </div>

              <AnimatePresence>
                {sent && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-5 flex items-center gap-2.5 rounded-2xl border border-green-500/30 bg-green-500/10 px-4 py-3.5 text-sm font-medium text-green-700 dark:text-green-400"
                    role="status"
                  >
                    <SendHorizontal size={16} className="shrink-0" />
                    Your email client should now be open with your message addressed to {profile.email}. Press send
                    there to deliver it.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
