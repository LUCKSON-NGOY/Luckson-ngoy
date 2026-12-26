import { Check, Maximize2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PORTFOLIO_DATA, type SkillProof } from '../data/portfolioData';

export function SkillsSection() {
  const { skills } = PORTFOLIO_DATA;
  const [lightboxProof, setLightboxProof] = useState<SkillProof | null>(null);

  useEffect(() => {
    if (!lightboxProof) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxProof(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxProof]);

  const getSpanClass = (id: string) => {
    switch (id) {
      case 'rh':
      case 'youtube':
        return 'md:col-span-2 lg:col-span-12';
      case 'digital':
      case 'outils':
        return 'md:col-span-2 lg:col-span-7';
      case 'ia':
      case 'atouts':
        return 'md:col-span-2 lg:col-span-5';
      default:
        return 'lg:col-span-6';
    }
  };

  const getListClass = (id: string) => {
    switch (id) {
      case 'rh':
      case 'youtube':
        return 'grid grid-cols-1 gap-x-7 gap-y-5 sm:grid-cols-2 lg:grid-cols-3';
      case 'digital':
        return 'grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2';
      case 'outils':
        return 'grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-3';
      case 'atouts':
        return 'grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2';
      default:
        return 'space-y-5';
    }
  };

  return (
    <section
      id="competences"
      className="reveal-section theme-surface border-t border-zinc-200/80 py-16 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tabular-nums text-blue-600 dark:text-blue-400">
            03
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-balance text-zinc-950 sm:text-3xl dark:text-white">
            Compétences
          </h2>
          <p className="mt-2 text-base text-zinc-600 dark:text-zinc-400">
            Savoir-faire détaillé en ressources humaines, digital, outils d&apos;IA, YouTube et bureautique.
          </p>
        </div>

        {/* Grille symétrique 12 | 7+5 | 12 | 7+5 offrant une lecture confortable à chaque description */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {skills.map((group) => (
            <article
              key={group.id}
              tabIndex={0}
              className={`interactive-card rounded-2xl border border-zinc-200/90 bg-white p-6 hover:border-blue-600/45 hover:shadow-lg hover:shadow-zinc-950/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:p-7 dark:border-zinc-800 dark:bg-zinc-900/90 dark:hover:border-blue-500/45 dark:hover:shadow-black/40 ${getSpanClass(
                group.id
              )}`}
            >
              <div className="border-b border-zinc-100 pb-4 dark:border-zinc-800">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
                    {group.category}
                  </h3>
                  <span className="font-mono text-xs font-medium tabular-nums text-blue-600 dark:text-blue-400">
                    {String(group.items.length).padStart(2, '0')}
                  </span>
                </div>
                <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {group.description}
                </p>
              </div>

              <ul className={`mt-5 ${getListClass(group.id)}`}>
                {group.items.map((item) => (
                  <li key={item.name} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold leading-snug text-zinc-950 dark:text-white">
                        {item.name}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              {group.proof && (
                <div className="mt-7 border-t border-zinc-100 pt-6 dark:border-zinc-800">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-display text-base font-bold text-zinc-950 dark:text-white">
                      {group.proof.label}
                    </p>
                    <button
                      type="button"
                      onClick={() => setLightboxProof(group.proof ?? null)}
                      className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs font-medium text-zinc-700 transition-colors hover:border-blue-600 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-blue-400 dark:hover:text-blue-400"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Agrandir</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setLightboxProof(group.proof ?? null)}
                    aria-label={`Agrandir : ${group.proof.label}`}
                    className="mt-3 block w-full max-w-2xl overflow-hidden rounded-xl border border-zinc-200 bg-white p-3 text-left transition-all hover:border-blue-600/50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:p-4 dark:border-zinc-700"
                  >
                    <img
                      src={group.proof.imageUrl}
                      alt={group.proof.imageAlt}
                      className="h-auto w-full rounded-md object-contain"
                    />
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>

      {/* Visionneuse plein écran au clic */}
      {lightboxProof && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxProof.label}
          onClick={() => setLightboxProof(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-4 shadow-2xl sm:p-6 dark:border-zinc-700"
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="font-display text-base font-bold text-zinc-950">
                {lightboxProof.label}
              </p>
              <button
                type="button"
                onClick={() => setLightboxProof(null)}
                aria-label="Fermer l'image"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-900 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <img
              src={lightboxProof.imageUrl}
              alt={lightboxProof.imageAlt}
              className="max-h-[75vh] w-full rounded-lg object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
