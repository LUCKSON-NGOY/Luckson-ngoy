import { ArrowRight, Globe, Layers, Megaphone, PenTool, Users } from 'lucide-react';
import type { LocalizedContent } from '../data/translations';

const SERVICE_ICONS: Record<string, typeof Globe> = {
  wordpress: Globe,
  saas: Layers,
  'cm-seo': Megaphone,
  content: PenTool,
  'hr-support': Users,
};

const ICON_TONES: Record<string, string> = {
  wordpress: 'bg-[#ECEEFF] text-[#1D18A8] dark:bg-[#1D18A8]/20 dark:text-[#9AA6FF]',
  saas: 'bg-[#ECEBFB] text-[#251FC2] dark:bg-[#251FC2]/25 dark:text-[#A49EFF]',
  'cm-seo': 'bg-[#ECEEFF] text-[#1D18A8] dark:bg-[#1D18A8]/20 dark:text-[#9AA6FF]',
  content: 'bg-[#ECEBFB] text-[#251FC2] dark:bg-[#251FC2]/25 dark:text-[#A49EFF]',
  'hr-support': 'bg-[#050409] text-white dark:bg-[#3B52E6] dark:text-white',
};

interface AboutAndLanguagesSectionProps {
  about: LocalizedContent['about'];
  languages: LocalizedContent['languages'];
}

export function AboutAndLanguagesSection({
  about,
  languages,
}: AboutAndLanguagesSectionProps) {
  return (
    <section
      id="a-propos"
      className="reveal-section theme-surface overflow-hidden bg-white py-20 sm:py-28 dark:bg-[#0B0912]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* À propos (gauche) */}
          <div className="relative lg:col-span-7">
            <svg
              viewBox="0 0 220 220"
              fill="none"
              aria-hidden="true"
              className="orbit-ring pointer-events-none absolute -top-12 -left-12 h-40 w-40 opacity-35"
            >
              <circle
                cx="110"
                cy="110"
                r="92"
                stroke="#3B52E6"
                strokeWidth="2"
                strokeDasharray="10 14"
              />
              <circle cx="110" cy="18" r="6" fill="#0EA5E9" />
            </svg>

            <p className="font-display relative text-xs font-bold tracking-[0.2em] text-[#1D18A8] uppercase dark:text-[#7C8BFF]">
              01
            </p>
            <h2 className="font-display relative mt-3 text-3xl font-extrabold tracking-[-0.025em] text-balance text-[#050409] sm:text-5xl dark:text-[#FBF6F1]">
              {about.title}
            </h2>
            <p className="relative mt-5 max-w-3xl text-lg leading-[1.65] font-medium text-[#16141C] sm:text-[1.3rem] dark:text-[#ECE8F4]">
              {about.text}
            </p>

            <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {about.pillars.map((pillar, idx) => (
                <div
                  key={pillar.index}
                  className="reveal-item interactive-card rounded-[24px] border border-[#ECE6DF] bg-[#FBF6F1] p-6 dark:border-[#241F32] dark:bg-[#12101A]"
                >
                  <p
                    className={`font-display text-xs font-bold tracking-[0.16em] ${
                      idx === 0
                        ? 'text-[#1D18A8] dark:text-[#7C8BFF]'
                        : 'text-[#251FC2] dark:text-[#A49EFF]'
                    }`}
                  >
                    {pillar.index}
                  </p>
                  <h3 className="font-display mt-2 text-lg font-bold text-[#050409] dark:text-[#FBF6F1]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5866] dark:text-[#A9A3B5]">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Langues (droite) */}
          <div id="langues" className="lg:col-span-5">
            <p className="font-display text-xs font-bold tracking-[0.2em] text-[#251FC2] uppercase dark:text-[#A49EFF]">
              01 · B
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.025em] text-balance text-[#050409] sm:text-4xl dark:text-[#FBF6F1]">
              {languages.title}
            </h2>

            <div className="reveal-item interactive-card mt-7 rounded-[28px] border border-[#ECE6DF] bg-[#FBF6F1] p-7 sm:p-8 dark:border-[#241F32] dark:bg-[#12101A]">
              <ul className="space-y-6">
                {languages.items.map((lang) => (
                  <li key={lang.id}>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-display text-sm font-bold text-[#050409] dark:text-[#FBF6F1]">
                        {lang.name}
                      </span>
                      <span className="text-xs font-semibold text-[#5C5866] dark:text-[#A9A3B5]">
                        {lang.level}
                      </span>
                    </div>
                    <div
                      aria-hidden="true"
                      className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#ECE6DF] dark:bg-[#241F32]"
                    >
                      <div
                        className={`lang-bar-fill h-full rounded-full bg-gradient-to-r from-[#251FC2] to-[#0EA5E9] ${lang.barWidth}`}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ServicesSectionProps {
  services: LocalizedContent['services'];
}

export function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="reveal-section theme-surface bg-[#FBF6F1] py-20 sm:py-28 dark:bg-[#050409]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-display text-xs font-bold tracking-[0.2em] text-[#1D18A8] uppercase dark:text-[#7C8BFF]">
              02
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.025em] text-balance text-[#050409] sm:text-5xl dark:text-[#FBF6F1]">
              {services.title}
            </h2>
            <p className="mt-3 text-base text-[#5C5866] sm:text-lg dark:text-[#A9A3B5]">
              {services.subtitle}
            </p>
          </div>
          <a
            href="#contact"
            className="arrea-btn group inline-flex min-h-[46px] w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#D9D1C7] bg-white px-5 text-sm font-bold text-[#050409] hover:border-[#050409] dark:border-[#2E2840] dark:bg-[#12101A] dark:text-[#FBF6F1] dark:hover:border-[#4F6BFF]"
          >
            <span>{services.ctaCard.button}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.items.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id] ?? Globe;
            const tone = ICON_TONES[service.id] ?? ICON_TONES.wordpress;
            const orderLabel = String(index + 1).padStart(2, '0');

            return (
              <article
                key={service.id}
                tabIndex={0}
                className="reveal-item interactive-card group flex h-full flex-col justify-between rounded-[28px] border border-[#ECE6DF] bg-white p-7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B52E6] sm:p-8 dark:border-[#241F32] dark:bg-[#12101A]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${tone}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-xs font-bold tabular-nums text-[#5C5866] dark:text-[#8A8396]">
                      {orderLabel}
                    </span>
                  </div>

                  <h3 className="font-display mt-7 text-xl font-extrabold tracking-[-0.015em] text-[#050409] dark:text-[#FBF6F1]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#5C5866] sm:text-[15px] dark:text-[#A9A3B5]">
                    {service.description}
                  </p>
                </div>
              </article>
            );
          })}

          {/* Carte sombre/orange signature Arréa */}
          <a
            href="#contact"
            className="reveal-item interactive-card group flex h-full flex-col justify-between rounded-[28px] bg-[#050409] p-7 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B52E6] sm:p-8 dark:bg-gradient-to-br dark:from-[#1D18A8] dark:to-[#3B52E6]"
          >
            <div>
              <p className="font-display text-xs font-bold tracking-[0.18em] text-[#7C8BFF] uppercase dark:text-white/90">
                {services.ctaCard.kicker}
              </p>
              <h3 className="font-display mt-4 text-2xl font-extrabold tracking-[-0.02em] text-white">
                {services.ctaCard.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#D5D0DE] sm:text-[15px] dark:text-white/90">
                {services.ctaCard.text}
              </p>
            </div>

            <div className="font-display mt-10 inline-flex items-center gap-2 text-sm font-bold text-white">
              <span>{services.ctaCard.button}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
                aria-hidden="true"
              />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
