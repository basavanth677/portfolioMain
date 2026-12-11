import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_CONTENT, PERSONAL_INFO } from '../data/portfolio';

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

type SubmissionState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'sent'; message: string }
  | { status: 'unconfigured'; message: string }
  | { status: 'error'; message: string };

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({ status: 'idle' });
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (data.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject (at least 3 characters).';
    }
    if (data.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmission({
        status: 'error',
        message: 'Please correct the highlighted fields before continuing.',
      });
      return;
    }

    if (!PERSONAL_INFO.formEndpoint.trim()) {
      setSubmission({
        status: 'unconfigured',
        message:
          'Direct form delivery is not yet connected to a backend or email service. Configure `formEndpoint` in `src/data/portfolio.ts` to enable live submissions, or use the options below to copy your message or open your email app.',
      });
      return;
    }

    setSubmission({ status: 'submitting' });
    try {
      const response = await fetch(PERSONAL_INFO.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error('Form endpoint returned an error response.');
      }

      setSubmission({
        status: 'sent',
        message: 'Your message has been delivered. Thank you for reaching out!',
      });
      setValues(INITIAL_VALUES);
    } catch {
      setSubmission({
        status: 'error',
        message:
          'Unable to send right now. Please try again later or reach out directly via LinkedIn.',
      });
    }
  };

  const buildMailtoHref = () => {
    const recipient = PERSONAL_INFO.emailIsPlaceholder ? '' : PERSONAL_INFO.email;
    const subject = encodeURIComponent(values.subject.trim() || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Hi Basavanth,\n\n${values.message.trim()}\n\nBest regards,\n${values.name.trim()}\n${values.email.trim()}`
    );
    return `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  const formattedMessageText = `To: ${PERSONAL_INFO.fullName}\nFrom: ${values.name} (${values.email})\nSubject: ${values.subject}\n\n${values.message}`;

  return (
    <section id="contact" className="bg-[#F6F7FA] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#E6A83B] uppercase">
            Contact
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#25243B] sm:text-4xl [text-wrap:balance]">
            {CONTACT_CONTENT.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#25243B]/75">
            {CONTACT_CONTENT.description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[#E8EAF0] bg-white p-6">
              <h3 className="font-display text-lg font-bold text-[#25243B]">
                Direct Channels
              </h3>
              <p className="mt-1 text-sm text-[#25243B]/65">
                Connect via verified social profiles or update contact placeholders before deployment.
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-xl border border-[#E8EAF0] p-3.5 transition-colors duration-150 hover:border-[#25243B]/30 hover:bg-[#F6F7FA]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#25243B] text-[#E6A83B]">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#25243B]/60">LinkedIn</p>
                    <p className="truncate text-sm font-semibold text-[#25243B]">
                      Basavanth Reddy
                    </p>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-xl border border-[#E8EAF0] p-3.5 transition-colors duration-150 hover:border-[#25243B]/30 hover:bg-[#F6F7FA]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#25243B] text-[#E6A83B]">
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#25243B]/60">GitHub</p>
                    <p className="truncate text-sm font-semibold text-[#25243B]">
                      github.com/basavanth677
                    </p>
                  </div>
                </a>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E8EAF0] p-3.5">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E8EAF0] text-[#25243B]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#25243B]/60">
                        Email {PERSONAL_INFO.emailIsPlaceholder ? '(Editable Placeholder)' : ''}
                      </p>
                      <p className="truncate text-sm font-semibold text-[#25243B]">
                        {PERSONAL_INFO.email}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E8EAF0] text-[#25243B]/70 hover:bg-[#F6F7FA] hover:text-[#25243B] cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-4 w-4 text-emerald-700" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E8EAF0] p-3.5">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E8EAF0] text-[#25243B]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#25243B]/60">
                        Phone {PERSONAL_INFO.phoneIsPlaceholder ? '(Editable Placeholder)' : ''}
                      </p>
                      <p className="truncate text-sm font-semibold text-[#25243B] tabular-nums">
                        {PERSONAL_INFO.phone}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E8EAF0] text-[#25243B]/70 hover:bg-[#F6F7FA] hover:text-[#25243B] cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-4 w-4 text-emerald-700" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3.5 rounded-xl border border-[#E8EAF0] p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E8EAF0] text-[#25243B]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#25243B]/60">Location</p>
                    <p className="text-sm font-semibold text-[#25243B]">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#E8EAF0] bg-white p-6 sm:p-8"
            >
              <h3 className="font-display text-lg font-bold text-[#25243B]">
                Send a Message
              </h3>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#25243B]/80"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-lg border border-[#E8EAF0] bg-[#F6F7FA]/60 px-3.5 py-2.5 text-sm text-[#25243B] placeholder:text-[#25243B]/40 focus:border-[#25243B] focus:bg-white focus:outline-none"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#25243B]/80"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-lg border border-[#E8EAF0] bg-[#F6F7FA]/60 px-3.5 py-2.5 text-sm text-[#25243B] placeholder:text-[#25243B]/40 focus:border-[#25243B] focus:bg-white focus:outline-none"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-[#25243B]/80"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, subject: e.target.value }));
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Collaboration, project inquiry, or learning opportunity"
                  className="mt-1.5 w-full rounded-lg border border-[#E8EAF0] bg-[#F6F7FA]/60 px-3.5 py-2.5 text-sm text-[#25243B] placeholder:text-[#25243B]/40 focus:border-[#25243B] focus:bg-white focus:outline-none"
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#25243B]/80"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Write your message here..."
                  className="mt-1.5 w-full resize-y rounded-lg border border-[#E8EAF0] bg-[#F6F7FA]/60 px-3.5 py-2.5 text-sm text-[#25243B] placeholder:text-[#25243B]/40 focus:border-[#25243B] focus:bg-white focus:outline-none"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.message}
                  </p>
                )}
              </div>

              {submission.status === 'error' && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-xs font-medium text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{submission.message}</span>
                </div>
              )}

              {submission.status === 'sent' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs font-medium text-emerald-900"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{submission.message}</span>
                </div>
              )}

              {submission.status === 'unconfigured' && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-[#E6A83B]/45 bg-[#E6A83B]/10 p-4 text-xs leading-relaxed text-[#25243B]"
                >
                  <div className="flex items-start gap-2.5 font-semibold">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B37B16]" aria-hidden="true" />
                    <span>Form Validated — Email Backend Not Configured</span>
                  </div>
                  <p className="mt-1.5 text-[#25243B]/80">{submission.message}</p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#25243B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#31304D] transition-colors duration-150"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(formattedMessageText, 'draft')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#25243B]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#25243B] hover:bg-[#F6F7FA] transition-colors duration-150 cursor-pointer"
                    >
                      {copiedField === 'draft' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                          <span>Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={submission.status === 'submitting'}
                  className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#25243B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#31304D] disabled:opacity-60 transition-colors duration-150 cursor-pointer"
                >
                  <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {submission.status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
