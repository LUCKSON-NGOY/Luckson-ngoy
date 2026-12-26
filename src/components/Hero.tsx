import { ArrowRight, Download } from 'lucide-react';
import { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { usePrefersReducedMotion, useTypewriter } from '../hooks/useTypewriter';

export function Hero() {
  const { identity, contact, languages } = PORTFOLIO_DATA;
  const prefersReducedMotion = usePrefersReducedMotion();
  const typedRole = useTypewriter(identity.roles, prefersReducedMotion);

  const [imageError, setImageError] = useState(false);
  const [cvNotice, setCvNotice] = useState<string | null>(null);
  const [checkingCv, setCheckingCv] = useState(false);

  const handleCvDownload = async () => {
    setCvNotice(null);
    setCheckingCv(true);
    try {
      const response = await fetch(identity.cvUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.toLowerCase().includes('pdf')) {
        const link = document.createElement('a');
        link.href = identity.cvUrl;
        link.download = 'Luckson_Ngoy_CV.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        setCvNotice(
          'Le fichier cv.pdf n’est pas encore déposé sur le serveur. Contactez-moi ci-dessous pour le recevoir directement par e-mail ou WhatsApp.'
        );
      }
    } catch {
      setCvNotice(
        'Impossible d’accéder au fichier cv.pdf pour le moment. Contactez-moi ci-dessous pour le recevoir directement.'
      );
    } finally {
      setCheckingCv(false);
    }
  };

  const overviewStrip = [
    {
      label: 'Formation',
      value: 'Licence en GRH',
      detail: 'ISC Lubumbashi · 2026',
    },
    {
      label: 'Domaines',
      value: 'Web & Ressources humaines',
      detail: 'WordPress · SaaS · SEO · IA',
    },
    {
      label: 'Langues',
      value: `${languages.length} langues`,
      detail: 'Français · Swahili · Lingala · Anglais',
    },
    {
      label: 'Base',
      value: contact.location,
      detail: 'E-mail & WhatsApp directs',
    },
  ];

  return (
    <section
      id="accueil"
      className="editorial-grid-bg relative pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20"
    >
      {/* Fondu bas doux pour intégrer la grille architecturale au fond */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white to-transparent dark:from-[#050505]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Colonne gauche : Identité, métiers animés, accroche, actions */}
          <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-7">
            <p className="text-xs font-medium tracking-wide text-zinc-500 dark:text-zinc-400">
              {contact.location}
              <span aria-hidden="true" className="mx-2 text-zinc-300 dark:text-zinc-700">
                ·
              </span>
              Portfolio professionnel
            </p>

            <h1 className="font-display mt-3 text-4xl font-bold tracking-tight text-balance text-zinc-950 sm:text-5xl lg:text-6xl dark:text-white">
              {identity.name}
            </h1>

            {/* Animation d'écriture séquentielle des métiers */}
            <div className="mt-4 min-h-[2.25rem] sm:min-h-[2.5rem]">
              <p
                aria-label={identity.roles.join(' · ')}
                className="font-display text-lg font-semibold text-blue-600 sm:text-2xl dark:text-blue-400"
              >
                <span>{typedRole}</span>
                {!prefersReducedMotion && <span aria-hidden="true" className="typewriter-caret" />}
              </p>
            </div>

            {!prefersReducedMotion && (
              <p className="mt-2 max-w-xl text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                {identity.roles.join(' · ')}
              </p>
            )}

            <p className="mt-7 max-w-xl text-lg leading-relaxed font-normal text-zinc-700 sm:text-xl dark:text-zinc-300">
              « {identity.tagline} »
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#contact"
                className="inline-flex min-h-[46px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-all hover:bg-blue-700 hover:shadow-md hover:shadow-blue-600/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <span>Travaillons ensemble</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCvDownload}
                disabled={checkingCv}
                className="theme-surface inline-flex min-h-[46px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-zinc-300 bg-white px-6 py-2.5 text-sm font-semibold text-zinc-900 hover:border-blue-600 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:border-blue-400 dark:hover:text-blue-400"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{checkingCv ? 'Vérification...' : 'Télécharger mon CV'}</span>
              </button>
            </div>

            {cvNotice && (
              <p
                role="status"
                className="mt-4 max-w-xl rounded-lg border border-blue-200 bg-blue-50/80 px-4 py-3 text-xs leading-relaxed text-zinc-800 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-zinc-200"
              >
                {cvNotice}
              </p>
            )}
          </div>

          {/* Colonne droite (haut sur mobile) : Portrait professionnel circulaire cadré */}
          <div className="order-1 flex items-center justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <div className="theme-surface relative aspect-square w-full max-w-[230px] overflow-hidden rounded-full border border-zinc-200 bg-zinc-100 shadow-xl shadow-zinc-950/[0.08] ring-8 ring-blue-600/[0.07] sm:max-w-[300px] lg:max-w-[390px] dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/50 dark:ring-blue-500/[0.12]">
              {!imageError ? (
                <img
                  src={identity.heroImage}
                  alt={identity.heroImageAlt}
                  loading="eager"
                  decoding="sync"
                  onError={() => setImageError(true)}
                  className="h-full w-full scale-[1.24] object-cover object-center transition-transform duration-500 hover:scale-[1.27]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-blue-950 p-6 text-center text-white">
                  <p className="font-display text-2xl font-bold">{identity.name}</p>
                  <p className="mt-1 text-sm text-blue-300">{contact.location}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bandeau synthétique 4 colonnes sous le split — 100 % issu des faits fournis */}
        <div className="theme-surface mt-12 grid grid-cols-1 divide-y divide-zinc-200/80 rounded-2xl border border-zinc-200/80 bg-white/95 sm:grid-cols-2 sm:divide-y-0 lg:mt-14 lg:grid-cols-4 lg:divide-x dark:divide-zinc-800/80 dark:border-zinc-800/80 dark:bg-zinc-950/85">
          {overviewStrip.map((item) => (
            <div key={item.label} className="px-5 py-5 sm:px-6">
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {item.label}
              </p>
              <p className="font-display mt-1.5 text-sm font-semibold text-zinc-950 dark:text-white">
                {item.value}
              </p>
              <p className="mt-0.5 text-xs text-zinc-600 tabular-nums dark:text-zinc-400">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
