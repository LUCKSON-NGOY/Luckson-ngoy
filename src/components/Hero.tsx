import { ArrowRight, Download, Sparkles } from 'lucide-react';
import { useState } from 'react';
import type { LocalizedContent } from '../data/translations';
import { usePrefersReducedMotion, useTypewriter } from '../hooks/useTypewriter';

interface HeroProps {
  identity: LocalizedContent['identity'];
  location: string;
}

export function Hero({ identity, location }: HeroProps) {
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
        setCvNotice(identity.cvMissingNotice);
      }
    } catch {
      setCvNotice(identity.cvErrorNotice);
    } finally {
      setCheckingCv(false);
    }
  };

  // Bandeau défilant continu (rôles réels répétés pour boucle fluide sans rupture)
  const marqueeItems = [...identity.roles, ...identity.roles];

  return (
    <>
      <section
        id="accueil"
        className="arrea-hero-bg relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
      >
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Colonne gauche : Eyebrow, H1 Montserrat 800, rotateur vertical Arréa, typewriter dégradé, boutons pilules */}
            <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-6">
              <p className="fade-up font-display text-xs font-bold tracking-[0.18em] text-[#1D18A8] uppercase dark:text-[#7C8BFF]">
                {location} · {identity.portfolioLabel}
              </p>

              <h1 className="fade-up-d1 font-display mt-4 text-4xl font-extrabold tracking-[-0.03em] text-[#050409] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08] dark:text-[#FBF6F1]">
                {identity.name}
                <span className="mt-2 block text-[1.65rem] font-extrabold leading-[1.15] sm:text-[2.15rem] lg:text-[2.35rem]">
                  <span className="text-[#3A3644] dark:text-[#D5D0DE]">
                    {identity.rotatorPrefix}{' '}
                  </span>
                  <span className="arrea-rotator" aria-hidden="true">
                    <span className="arrea-rotator-inner">
                      {identity.rotatorWords.map((word, idx) => (
                        <span
                          key={`${word}-${idx}`}
                          className={
                            idx % 2 === 0
                              ? 'grad-text'
                              : 'text-[#251FC2] dark:text-[#A49EFF]'
                          }
                        >
                          {word}
                        </span>
                      ))}
                    </span>
                  </span>
                  <span className="sr-only">
                    {identity.rotatorWords.slice(0, -1).join(' ')}
                  </span>
                </span>
              </h1>

              {/* Animation d'écriture séquentielle des métiers */}
              <div className="fade-up-d2 mt-5 min-h-[2.2rem]">
                <p
                  aria-label={identity.roles.join(' · ')}
                  className="font-display text-lg font-bold sm:text-xl"
                >
                  <span className="text-[#1D18A8] dark:text-[#7C8BFF]">{typedRole}</span>
                  {!prefersReducedMotion && (
                    <span aria-hidden="true" className="typewriter-caret" />
                  )}
                </p>
              </div>

              <p className="fade-up-d2 mt-3 max-w-xl text-base leading-relaxed text-[#3A3644] sm:text-lg dark:text-[#D5D0DE]">
                « {identity.tagline} »
              </p>

              <div className="fade-up-d3 mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#contact"
                  className="arrea-btn group inline-flex min-h-[54px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full bg-[#1D18A8] px-7 text-sm font-bold text-white hover:bg-[#16128A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B52E6] sm:text-[15px]"
                >
                  <span>{identity.ctaWork}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>

                <button
                  type="button"
                  onClick={handleCvDownload}
                  disabled={checkingCv}
                  className="arrea-btn inline-flex min-h-[54px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border-[1.5px] border-[#16141C] bg-white px-7 text-sm font-bold text-[#16141C] hover:bg-[#050409] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B52E6] disabled:opacity-60 sm:text-[15px] dark:border-[#FBF6F1]/40 dark:bg-transparent dark:text-[#FBF6F1] dark:hover:border-white dark:hover:bg-white dark:hover:text-[#050409]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{checkingCv ? identity.ctaCvChecking : identity.ctaCv}</span>
                </button>
              </div>

              {cvNotice && (
                <p
                  role="status"
                  className="mt-5 max-w-xl rounded-2xl border border-[#ECE6DF] bg-white px-5 py-3.5 text-xs leading-relaxed text-[#3A3644] shadow-sm dark:border-[#241F32] dark:bg-[#12101A] dark:text-[#D5D0DE]"
                >
                  {cvNotice}
                </p>
              )}
            </div>

            {/* Colonne droite (haut sur mobile) : Composition cinétique Arréa (ruban S tracé, roue bleue/orange, portrait circulaire, mini-maquettes flottantes) */}
            <div className="order-1 flex items-center justify-center lg:order-2 lg:col-span-6 lg:justify-end">
              <div className="relative flex w-full max-w-[360px] items-center justify-center py-6 sm:max-w-[480px] sm:py-8 lg:max-w-[540px]">
                {/* Ruban orange SVG tracé en direct avec flux lumineux blanc */}
                <svg
                  viewBox="0 0 620 520"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-6 inset-y-0 h-full w-[calc(100%+3rem)] opacity-90"
                >
                  <defs>
                    <linearGradient id="arreaHeroCurve" x1="0" y1="1" x2="1" y2="0">
                      <stop offset="0" stopColor="#0284C7" />
                      <stop offset="1" stopColor="#3B52E6" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M -20 460 C 60 390 50 290 140 265 C 240 236 270 390 385 360 C 495 330 450 190 520 140 C 570 105 568 55 600 32"
                    pathLength={1000}
                    fill="none"
                    stroke="url(#arreaHeroCurve)"
                    strokeWidth="14"
                    strokeLinecap="round"
                    className="arrea-draw-stroke"
                  />
                  <path
                    d="M -20 460 C 60 390 50 290 140 265 C 240 236 270 390 385 360 C 495 330 450 190 520 140 C 570 105 568 55 600 32"
                    pathLength={1000}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeOpacity="0.92"
                    strokeWidth="5"
                    strokeLinecap="round"
                    className="arrea-draw-glow"
                  />
                </svg>

                {/* Roue géométrique bleue & orange tournante (signature Arréa) */}
                <div
                  aria-hidden="true"
                  className="fade-up-d2 pointer-events-none absolute -top-1 right-0 z-20 h-14 w-14 sm:h-16 sm:w-16"
                >
                  <svg viewBox="0 0 100 100" className="spin-fast h-full w-full">
                    <g fill="none" stroke="#251FC2" strokeWidth="12" className="dark:stroke-[#A49EFF]">
                      <path d="M44.7 12.4 A38 38 0 0 1 81.9 70.7" />
                      <path d="M56.6 87.4 A38 38 0 0 1 12.3 54.6" />
                    </g>
                    <circle cx="50" cy="50" r="10" fill="#0EA5E9" />
                  </svg>
                </div>

                {/* Cadre du portrait circulaire de Luckson Ngoy avec anneau orbital */}
                <div className="float-slow-mid relative z-10 w-[300px] sm:w-[390px] lg:w-[430px]">
                  <svg
                    viewBox="0 0 420 420"
                    fill="none"
                    aria-hidden="true"
                    className="orbit-ring pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)] opacity-80"
                  >
                    <circle
                      cx="210"
                      cy="210"
                      r="198"
                      stroke="#3B52E6"
                      strokeWidth="1.5"
                      strokeDasharray="10 14"
                      opacity="0.55"
                    />
                    <circle
                      cx="210"
                      cy="210"
                      r="182"
                      stroke="#251FC2"
                      strokeWidth="1"
                      opacity="0.25"
                    />
                    <circle cx="210" cy="12" r="7" fill="#3B52E6" />
                    <circle cx="210" cy="408" r="5" fill="#0EA5E9" />
                  </svg>

                  <div className="theme-surface relative aspect-square w-full overflow-hidden rounded-full border-4 border-white bg-[#ECE6DF] shadow-[0_36px_72px_-28px_rgba(5,4,9,0.34)] dark:border-[#1B1726] dark:bg-[#12101A] dark:shadow-[0_36px_72px_-28px_rgba(0,0,0,0.85)]">
                    {!imageError ? (
                      <img
                        src={identity.heroImage}
                        alt={identity.heroImageAlt}
                        loading="eager"
                        decoding="sync"
                        onError={() => setImageError(true)}
                        className="h-full w-full scale-[1.24] object-cover object-center transition-transform duration-700 hover:scale-[1.28]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#050409] via-[#17122B] to-[#1D18A8] p-6 text-center text-white">
                        <p className="font-display text-2xl font-extrabold">{identity.name}</p>
                        <p className="mt-1 text-sm text-[#DDE5FF]">{location}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Mini-carte navigateur animée Arréa (barres grow) */}
                <div
                  aria-hidden="true"
                  className="float-slow absolute top-5 -left-4 z-20 hidden w-[156px] rounded-2xl border border-[#ECE6DF] bg-white p-3 shadow-[0_24px_48px_-24px_rgba(5,4,9,0.32)] sm:block lg:-left-8 dark:border-[#2A243A] dark:bg-[#12101A]"
                >
                  <div className="flex items-center gap-1.5 border-b border-[#F1ECE6] pb-2 dark:border-[#241F32]">
                    <span className="h-2 w-2 rounded-full bg-[#3B52E6]" />
                    <span className="h-2 w-2 rounded-full bg-[#ECE6DF] dark:bg-[#2A243A]" />
                    <span className="h-2 w-2 rounded-full bg-[#ECE6DF] dark:bg-[#2A243A]" />
                    <span className="ml-1 truncate rounded-full bg-[#FBF6F1] px-2 py-0.5 text-[9px] font-medium text-[#5C5866] dark:bg-[#1B1726] dark:text-[#A9A3B5]">
                      wordpress · saas
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center gap-2">
                    <div className="flex flex-1 flex-col gap-1.5">
                      <span className="arrea-mock-bar block h-2 w-[90%] rounded-full bg-[#16141C] dark:bg-[#FBF6F1]" />
                      <span
                        className="arrea-mock-bar block h-2 w-[65%] rounded-full bg-[#ECE6DF] dark:bg-[#2E2840]"
                        style={{ animationDelay: '0.25s' }}
                      />
                      <span
                        className="arrea-mock-bar mt-0.5 block h-3 w-[60%] rounded-full bg-[#1D18A8]"
                        style={{ animationDelay: '0.55s' }}
                      />
                    </div>
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-[#251FC2] to-[#0EA5E9]">
                      <span className="absolute -right-2 -bottom-2 h-7 w-7 rounded-full border-4 border-white/40" />
                    </div>
                  </div>
                </div>

                {/* Carte notification factuelle coulissante (arreaNotif) */}
                <div
                  aria-hidden="true"
                  className="arrea-notif-card absolute right-0 bottom-8 z-20 hidden rounded-2xl border border-[#ECE6DF] bg-white px-3.5 py-2.5 shadow-[0_24px_48px_-24px_rgba(5,4,9,0.28)] sm:block dark:border-[#2A243A] dark:bg-[#12101A]"
                >
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#ECEEFF] text-[#1D18A8] dark:bg-[#1D18A8]/25 dark:text-[#9AA6FF]">
                      <Sparkles className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="font-display text-[11px] font-bold text-[#050409] dark:text-[#FBF6F1]">
                        {identity.overviewStrip[0].value}
                      </p>
                      <p className="text-[10px] text-[#5C5866] dark:text-[#A9A3B5]">
                        {identity.overviewStrip[0].detail}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4 cartes de synthèse style Arréa .feature */}
          <div className="mt-14 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {identity.overviewStrip.map((item, idx) => (
              <div
                key={item.label}
                style={{ animationDelay: `${180 + idx * 80}ms` }}
                className="fade-up interactive-card rounded-2xl border border-[#ECE6DF] bg-white/90 px-5 py-4 dark:border-[#241F32] dark:bg-[#12101A]/90"
              >
                <p className="font-display text-[11px] font-bold tracking-[0.14em] text-[#1D18A8] uppercase dark:text-[#7C8BFF]">
                  {item.label}
                </p>
                <p className="font-display mt-1.5 text-sm font-bold text-[#050409] dark:text-[#FBF6F1]">
                  {item.value}
                </p>
                <p className="mt-0.5 text-xs text-[#5C5866] tabular-nums dark:text-[#A9A3B5]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bandeau défilant sombre signature Arréa */}
      <div
        aria-hidden="true"
        className="marquee-wrapper overflow-hidden bg-[#050409] py-5 text-white dark:border-y dark:border-[#1E1A2A]"
      >
        <div className="marquee-track flex items-center">
          {marqueeItems.map((role, index) => (
            <span
              key={`${role}-${index}`}
              className="font-display inline-flex shrink-0 items-center gap-8 pr-8 text-lg font-bold whitespace-nowrap sm:text-xl"
            >
              <span>{role}</span>
              <span className="h-2 w-2 rounded-full bg-[#3B52E6]" />
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
