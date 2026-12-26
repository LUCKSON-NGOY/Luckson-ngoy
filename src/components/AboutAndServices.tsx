import { ArrowRight, Globe, Layers, Megaphone, PenTool, Users } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const SERVICE_ICONS: Record<string, typeof Globe> = {
  wordpress: Globe,
  saas: Layers,
  'cm-seo': Megaphone,
  content: PenTool,
  'hr-support': Users,
};

export function AboutAndServices() {
  const { about, services } = PORTFOLIO_DATA;

  const pillars = [
    {
      index: '01',
      title: 'Fondamentaux RH',
      text: 'Administration du personnel, suivi des dossiers, recrutement, intégration et gestion des talents.',
    },
    {
      index: '02',
      title: 'Compétences digitales et IA',
      text: 'WordPress, SaaS, SEO, community management, création de contenu et usage de ChatGPT et Claude.',
    },
  ];

  return (
    <>
      {/* À propos */}
      <section
        id="a-propos"
        className="reveal-section theme-surface border-t border-zinc-200/80 py-16 sm:py-24 dark:border-zinc-800/80"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium tabular-nums text-blue-600 dark:text-blue-400">
                01
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-balance text-zinc-950 sm:text-3xl dark:text-white">
                {about.title}
              </h2>
            </div>

            <div className="lg:col-span-8">
              <p className="max-w-3xl text-lg leading-relaxed font-normal text-zinc-800 sm:text-[1.375rem] sm:leading-[1.55] dark:text-zinc-200">
                {about.text}
              </p>

              <div className="mt-10 grid grid-cols-1 gap-6 border-t border-zinc-200/80 pt-8 sm:grid-cols-2 dark:border-zinc-800/80">
                {pillars.map((pillar) => (
                  <div key={pillar.index}>
                    <p className="font-display flex items-baseline gap-2.5 text-base font-semibold text-zinc-950 dark:text-white">
                      <span className="font-mono text-xs tabular-nums text-blue-600 dark:text-blue-400">
                        {pillar.index}
                      </span>
                      <span>{pillar.title}</span>
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {pillar.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services — Grille 3×2 équilibrée avec carte d'action */}
      <section
        id="services"
        className="reveal-section theme-surface border-t border-zinc-200/80 bg-zinc-50/70 py-16 sm:py-24 dark:border-zinc-800/80 dark:bg-zinc-950/60"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tabular-nums text-blue-600 dark:text-blue-400">
                02
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-balance text-zinc-950 sm:text-3xl dark:text-white">
                Services
              </h2>
              <p className="mt-2 text-base text-zinc-600 dark:text-zinc-400">
                Accompagnement opérationnel pour entreprises, institutions et porteurs de projets.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = SERVICE_ICONS[service.id] ?? Globe;
              const orderLabel = String(index + 1).padStart(2, '0');

              return (
                <article
                  key={service.id}
                  tabIndex={0}
                  className="interactive-card group flex h-full flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 hover:border-blue-600/45 hover:shadow-lg hover:shadow-zinc-950/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:p-7 dark:border-zinc-800 dark:bg-zinc-900/90 dark:hover:border-blue-500/45 dark:hover:shadow-black/40"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors duration-200 group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-950/60 dark:text-blue-400 dark:group-hover:bg-blue-600 dark:group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-medium tabular-nums text-zinc-400 dark:text-zinc-500">
                        {orderLabel}
                      </span>
                    </div>

                    <h3 className="font-display mt-6 text-lg font-semibold text-zinc-950 dark:text-white">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {service.description}
                    </p>
                  </div>
                </article>
              );
            })}

            {/* Carte d'action pour équilibrer la grille 3×2 */}
            <a
              href="#contact"
              className="interactive-card group flex h-full flex-col justify-between rounded-2xl border border-zinc-900 bg-zinc-950 p-6 text-white hover:border-blue-500 hover:shadow-lg hover:shadow-blue-600/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:p-7 dark:border-blue-500/40 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              <div>
                <p className="text-xs font-medium text-blue-400 dark:text-blue-100">
                  Collaboration
                </p>
                <h3 className="font-display mt-3 text-xl font-semibold text-white">
                  Un projet web ou un besoin RH ?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300 dark:text-blue-50">
                  Échangeons directement sur vos objectifs et vos délais.
                </p>
              </div>

              <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white">
                <span>Me contacter</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
