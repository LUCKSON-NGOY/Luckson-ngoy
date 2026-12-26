import { AlertCircle, ArrowUpRight, Check, Copy, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

type SubmitState = 'idle' | 'submitting' | 'success' | 'mailto-opened' | 'error';

const QUICK_SUBJECTS = [
  'Site WordPress / SaaS',
  'Appui RH / Emploi',
  'Création de contenu',
];

export function ContactSection() {
  const { contact } = PORTFOLIO_DATA;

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
      setFeedback('Veuillez renseigner votre nom, votre adresse e-mail et votre message.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    // Option 1 : Formspree (si configuré)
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
            subject: trimmedSubject || 'Nouveau message depuis le portfolio',
            message: trimmedMessage,
          }),
        });

        if (!res.ok) {
          throw new Error('Erreur réseau Formspree');
        }

        setStatus('success');
        setFeedback(`Merci ${trimmedName}, votre message a bien été envoyé à ${contact.email}.`);
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        return;
      } catch {
        setStatus('error');
        setFeedback(
          "L'envoi automatique a échoué. Vous pouvez m'écrire directement sur lucson.luckson@gmail.com ou WhatsApp."
        );
        return;
      }
    }

    // Option 2 : Web3Forms (si configuré)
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
            subject: trimmedSubject || 'Nouveau message depuis le portfolio',
            message: trimmedMessage,
          }),
        });

        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error('Erreur Web3Forms');
        }

        setStatus('success');
        setFeedback(`Merci ${trimmedName}, votre message a bien été transmis à ${contact.email}.`);
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        return;
      } catch {
        setStatus('error');
        setFeedback(
          "L'envoi automatique a échoué. Vous pouvez m'écrire directement sur lucson.luckson@gmail.com ou WhatsApp."
        );
        return;
      }
    }

    // Option 3 : Bascule mailto directe vers lucson.luckson@gmail.com
    const mailSubject = encodeURIComponent(
      trimmedSubject || `Contact portfolio — ${trimmedName}`
    );
    const mailBody = encodeURIComponent(
      `Nom : ${trimmedName}\nE-mail : ${trimmedEmail}\n\nMessage :\n${trimmedMessage}`
    );
    const mailtoHref = `mailto:${contact.email}?subject=${mailSubject}&body=${mailBody}`;

    const anchor = document.createElement('a');
    anchor.href = mailtoHref;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    setStatus('mailto-opened');
    setFeedback(
      `Votre messagerie a été ouverte avec le message prêt à envoyer à ${contact.email}.`
    );
  };

  return (
    <section
      id="contact"
      className="reveal-section theme-surface border-t border-zinc-200/80 bg-white py-16 sm:py-24 dark:border-zinc-800/80 dark:bg-[#050505]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coordonnées directes */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-medium tabular-nums text-blue-600 dark:text-blue-400">
                06
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-balance text-zinc-950 sm:text-3xl dark:text-white">
                Contact
              </h2>
              <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                Disponible pour de nouveaux projets web, missions de création de contenu ou opportunités en gestion des ressources humaines.
              </p>

              <div className="mt-8 space-y-3.5">
                <div className="theme-surface flex items-center gap-3.5 rounded-2xl border border-zinc-200/90 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/70">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 ring-1 ring-zinc-200/80 dark:bg-zinc-950 dark:text-blue-400 dark:ring-zinc-800">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Localisation
                    </p>
                    <p className="text-sm font-semibold text-zinc-950 dark:text-white">
                      {contact.location}
                    </p>
                  </div>
                </div>

                <div className="theme-surface flex items-center justify-between gap-3 rounded-2xl border border-zinc-200/90 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/70">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 ring-1 ring-zinc-200/80 dark:bg-zinc-950 dark:text-blue-400 dark:ring-zinc-800">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        E-mail
                      </p>
                      <a
                        href={`mailto:${contact.email}`}
                        className="block truncate text-sm font-semibold text-zinc-950 hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
                      >
                        {contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copier l'adresse e-mail"
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 hover:border-blue-600 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-blue-400 dark:hover:text-blue-400"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                        <span>Copié</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copier</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-card group flex items-center justify-between gap-3 rounded-2xl border border-zinc-900 bg-zinc-950 p-4 text-white hover:border-blue-500 hover:shadow-lg hover:shadow-blue-600/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-blue-500"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-zinc-400">
                        WhatsApp direct
                      </p>
                      <p className="font-mono text-sm font-semibold tabular-nums text-white">
                        {contact.whatsappDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-400"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Formulaire de contact */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="theme-surface rounded-2xl border border-zinc-200/90 bg-zinc-50/50 p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/60"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
                  Envoyer un message
                </h3>
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  * Champs requis
                </span>
              </div>

              {/* Sélecteurs rapides d'objet */}
              <div className="mt-5">
                <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  Sujet rapide
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {QUICK_SUBJECTS.map((preset) => {
                    const isSelected = subject === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setSubject(preset)}
                        className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-lg border px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                          isSelected
                            ? 'border-blue-600 bg-blue-600 text-white dark:border-blue-500 dark:bg-blue-600'
                            : 'border-zinc-200 bg-white text-zinc-700 hover:border-blue-600/50 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-blue-500/50 dark:hover:text-white'
                        }`}
                      >
                        {preset}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                  >
                    Nom complet *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Votre nom"
                    className="theme-surface mt-2 block min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-blue-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                  >
                    Adresse e-mail *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vous@exemple.com"
                    className="theme-surface mt-2 block min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                >
                  Objet
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Création de site, opportunité RH, collaboration..."
                  className="theme-surface mt-2 block min-h-[44px] w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-blue-500"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Décrivez votre besoin ou votre proposition..."
                  className="theme-surface mt-2 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-blue-500"
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`mt-5 flex items-start gap-2.5 rounded-lg border px-4 py-3 text-sm ${
                    status === 'error'
                      ? 'border-red-200 bg-red-50 text-red-900 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-200'
                      : 'border-blue-200 bg-blue-50 text-zinc-900 dark:border-blue-900/60 dark:bg-blue-950/30 dark:text-zinc-100'
                  }`}
                >
                  {status === 'error' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" aria-hidden="true" />
                  ) : (
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  )}
                  <span>{feedback}</span>
                </div>
              )}

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-all hover:bg-blue-700 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-60 sm:w-auto dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {status === 'submitting' ? 'Envoi en cours...' : 'Envoyer le message'}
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
