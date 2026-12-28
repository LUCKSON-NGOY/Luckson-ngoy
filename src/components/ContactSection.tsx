import { AlertCircle, ArrowUpRight, Check, Copy, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import type { LocalizedContent } from '../data/translations';

type SubmitState = 'idle' | 'submitting' | 'success' | 'mailto-opened' | 'error';

interface ContactSectionProps {
  contact: LocalizedContent['contact'];
}

export function ContactSection({ contact }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<SubmitState>('idle');
  const [feedback, setFeedback] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus('error');
      setFeedback(contact.validationError);
      return;
    }

    setStatus('submitting');
    setFeedback('');

    if (contact.formspreeEndpoint) {
      try {
        const res = await fetch(contact.formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            subject: trimmedSubject || contact.defaultSubject,
            message: trimmedMessage,
          }),
        });

        if (!res.ok) {
          throw new Error('Formspree error');
        }

        setStatus('success');
        setFeedback(contact.successMessage(trimmedName, contact.email));
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        return;
      } catch {
        setStatus('error');
        setFeedback(contact.autoSendError);
        return;
      }
    }

    if (contact.web3formsKey) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: contact.web3formsKey,
            name: trimmedName,
            email: trimmedEmail,
            subject: trimmedSubject || contact.defaultSubject,
            message: trimmedMessage,
          }),
        });

        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error('Web3Forms error');
        }

        setStatus('success');
        setFeedback(contact.web3SuccessMessage(trimmedName, contact.email));
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        return;
      } catch {
        setStatus('error');
        setFeedback(contact.autoSendError);
        return;
      }
    }

    const mailSubject = encodeURIComponent(
      trimmedSubject || contact.mailtoFallbackSubject(trimmedName)
    );
    const mailBody = encodeURIComponent(
      `Name / Nom : ${trimmedName}\nEmail : ${trimmedEmail}\n\nMessage :\n${trimmedMessage}`
    );
    const mailtoHref = `mailto:${contact.email}?subject=${mailSubject}&body=${mailBody}`;

    const anchor = document.createElement('a');
    anchor.href = mailtoHref;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    setStatus('mailto-opened');
    setFeedback(contact.mailtoOpenedMessage(contact.email));
  };

  return (
    <section
      id="contact"
      className="reveal-section theme-surface bg-[#FBF6F1] py-16 sm:py-24 dark:bg-[#050409]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Grande bannière divisée signature Arréa (rounded 36px) */}
        <div className="overflow-hidden rounded-[36px] border border-[#ECE6DF] bg-white shadow-[0_40px_80px_-50px_rgba(5,4,9,0.35)] dark:border-[#241F32] dark:bg-[#12101A] dark:shadow-[0_40px_80px_-45px_rgba(0,0,0,0.85)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Panneau gauche sombre nuit Arréa */}
            <div className="relative flex flex-col justify-between bg-[#050409] p-7 text-white sm:p-11 lg:col-span-5" style={{ backgroundImage: 'radial-gradient(420px 320px at 80% 10%, rgba(59,82,230,0.28) 0%, rgba(5,4,9,0) 70%), radial-gradient(360px 280px at 0% 100%, rgba(37,31,194,0.28) 0%, rgba(5,4,9,0) 70%)' }}>
              <div>
                <p className="font-display text-xs font-bold tracking-[0.2em] text-[#7C8BFF] uppercase">
                  05
                </p>
                <h2 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.025em] text-balance text-white sm:text-4xl">
                  {contact.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#D5D0DE] sm:text-base">
                  {contact.subtitle}
                </p>

                <div className="mt-8 space-y-3.5">
                  <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#7C8BFF]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-[#B9B4C4]">
                        {contact.locationLabel}
                      </p>
                      <p className="font-display text-sm font-bold text-white">
                        {contact.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#7C8BFF]">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#B9B4C4]">
                          {contact.emailLabel}
                        </p>
                        <a
                          href={`mailto:${contact.email}`}
                          className="font-display block truncate text-sm font-bold text-white hover:text-[#4F6BFF]"
                        >
                          {contact.email}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={contact.copyAria}
                      className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 text-xs font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B52E6]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#7C8BFF]" aria-hidden="true" />
                          <span>{contact.copiedButton}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{contact.copyButton}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <a
                    href={contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="arrea-btn group flex items-center justify-between gap-3 rounded-2xl bg-[#1D18A8] p-4 text-white hover:bg-[#16128A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B52E6]"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                        <MessageCircle className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-medium text-white/80">
                          {contact.whatsappLabel}
                        </p>
                        <p className="font-display text-sm font-bold tabular-nums text-white">
                          {contact.whatsappDisplay}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>

            {/* Panneau droit formulaire */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-7 sm:p-11 lg:col-span-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-extrabold text-[#050409] dark:text-[#FBF6F1]">
                  {contact.formTitle}
                </h3>
                <span className="text-xs text-[#5C5866] dark:text-[#A9A3B5]">
                  {contact.requiredNote}
                </span>
              </div>

              {/* Puces de sujet rapide style Arréa .chips */}
              <div className="mt-5">
                <p className="text-xs font-semibold text-[#5C5866] dark:text-[#A9A3B5]">
                  {contact.quickSubjectLabel}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {contact.quickSubjects.map((preset) => {
                    const isSelected = subject === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setSubject(preset)}
                        aria-pressed={isSelected}
                        className={`font-display min-h-[40px] shrink-0 whitespace-nowrap rounded-full border px-4 text-xs font-bold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B52E6] ${
                          isSelected
                            ? 'border-[#050409] bg-[#050409] text-white dark:border-[#3B52E6] dark:bg-[#3B52E6] dark:text-white'
                            : 'border-[#D9D1C7] bg-white text-[#3A3644] hover:border-[#050409] dark:border-[#2E2840] dark:bg-[#191624] dark:text-[#D5D0DE] dark:hover:border-[#4F6BFF]'
                        }`}
                      >
                        {preset}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-display block text-xs font-bold text-[#16141C] dark:text-[#ECE8F4]"
                  >
                    {contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={contact.namePlaceholder}
                    className="theme-surface mt-2 block min-h-[48px] w-full rounded-2xl border border-[#D9D1C7] bg-[#FBF6F1]/60 px-4 py-2.5 text-base text-[#16141C] placeholder:text-[#8A8396] focus:border-[#3B52E6] focus:bg-white focus:ring-2 focus:ring-[#3B52E6]/20 focus:outline-none sm:text-sm dark:border-[#2E2840] dark:bg-[#191624] dark:text-[#FBF6F1] dark:placeholder:text-[#7D768B] dark:focus:border-[#4F6BFF]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-display block text-xs font-bold text-[#16141C] dark:text-[#ECE8F4]"
                  >
                    {contact.emailFieldLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={contact.emailPlaceholder}
                    className="theme-surface mt-2 block min-h-[48px] w-full rounded-2xl border border-[#D9D1C7] bg-[#FBF6F1]/60 px-4 py-2.5 text-base text-[#16141C] placeholder:text-[#8A8396] focus:border-[#3B52E6] focus:bg-white focus:ring-2 focus:ring-[#3B52E6]/20 focus:outline-none sm:text-sm dark:border-[#2E2840] dark:bg-[#191624] dark:text-[#FBF6F1] dark:placeholder:text-[#7D768B] dark:focus:border-[#4F6BFF]"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="font-display block text-xs font-bold text-[#16141C] dark:text-[#ECE8F4]"
                >
                  {contact.subjectLabel}
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={contact.subjectPlaceholder}
                  className="theme-surface mt-2 block min-h-[48px] w-full rounded-2xl border border-[#D9D1C7] bg-[#FBF6F1]/60 px-4 py-2.5 text-base text-[#16141C] placeholder:text-[#8A8396] focus:border-[#3B52E6] focus:bg-white focus:ring-2 focus:ring-[#3B52E6]/20 focus:outline-none sm:text-sm dark:border-[#2E2840] dark:bg-[#191624] dark:text-[#FBF6F1] dark:placeholder:text-[#7D768B] dark:focus:border-[#4F6BFF]"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="font-display block text-xs font-bold text-[#16141C] dark:text-[#ECE8F4]"
                >
                  {contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={contact.messagePlaceholder}
                  className="theme-surface mt-2 block w-full rounded-2xl border border-[#D9D1C7] bg-[#FBF6F1]/60 px-4 py-3 text-base text-[#16141C] placeholder:text-[#8A8396] focus:border-[#3B52E6] focus:bg-white focus:ring-2 focus:ring-[#3B52E6]/20 focus:outline-none sm:text-sm dark:border-[#2E2840] dark:bg-[#191624] dark:text-[#FBF6F1] dark:placeholder:text-[#7D768B] dark:focus:border-[#4F6BFF]"
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`mt-5 flex items-start gap-2.5 rounded-2xl border px-4 py-3.5 text-sm ${
                    status === 'error'
                      ? 'border-red-200 bg-red-50 text-red-900 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-200'
                      : 'border-[#3B52E6]/30 bg-[#ECEEFF] text-[#16141C] dark:border-[#3B52E6]/40 dark:bg-[#1D18A8]/20 dark:text-[#FBF6F1]'
                  }`}
                >
                  {status === 'error' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" aria-hidden="true" />
                  ) : (
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1D18A8] dark:text-[#7C8BFF]" aria-hidden="true" />
                  )}
                  <span>{feedback}</span>
                </div>
              )}

              <div className="mt-7">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="arrea-btn group inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#1D18A8] px-8 text-sm font-bold text-white hover:bg-[#16128A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B52E6] disabled:opacity-60 sm:w-auto"
                >
                  <Send className="arrea-send-icon h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                  <span>
                    {status === 'submitting' ? contact.submittingButton : contact.submitButton}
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
