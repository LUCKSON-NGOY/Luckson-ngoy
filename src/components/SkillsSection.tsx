import { Check, Maximize2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { LocalizedContent, SkillProof } from '../data/translations';

interface SkillsSectionProps {
  skills: LocalizedContent['skills'];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  const [lightboxProof, setLightboxProof] = useState<SkillProof | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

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
        return 'grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3';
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

  const getCheckTone = (id: string) => {
    if (id === 'digital' || id === 'ia') {
      return 'bg-[#BAE6FD]/75 text-[#0369A1] dark:bg-[#0284C7]/30 dark:text-[#7DD3FC]';
    }
    return 'bg-[#E0F2FE] text-[#0284C7] dark:bg-[#0EA5E9]/20 dark:text-[#38BDF8]';
  };

  const getBannerHeightClass = (id: string) => {
    if (id === 'rh' || id === 'youtube') {
      return 'aspect-[16/9] max-h-[260px] sm:max-h-[300px]';
    }
    return 'aspect-[16/9] max-h-[220px]';
  };

  return (
    <section
      id="competences"
      className="reveal-section theme-surface bg-[#E0F2FE] py-20 sm:py-28 dark:bg-[#061826]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-display text-xs font-bold tracking-[0.2em] text-black uppercase dark:text-[#38BDF8]">
            03
          </p>
          <h2 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.025em] text-balance text-black sm:text-5xl dark:text-[#F0F9FF]">
            {skills.title}
          </h2>
          <p className="mt-3 text-base text-black sm:text-lg dark:text-[#BAE6FD]/85">
            {skills.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {skills.groups.map((group) => {
            const hasFailed = Boolean(failedImages[group.id]);
            return (
              <article
                key={group.id}
                tabIndex={0}
                className={`reveal-item interactive-card group overflow-hidden rounded-[28px] border border-[#BAE6FD] bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] dark:border-[#16405C] dark:bg-[#0B2336] ${getSpanClass(
                  group.id
                )}`}
              >
                {/* Photo éditoriale dédiée à chaque pôle */}
                <div
                  className={`relative w-full overflow-hidden border-b border-[#BAE6FD] bg-[#BAE6FD]/40 dark:border-[#16405C] dark:bg-[#0F2F47] ${getBannerHeightClass(
                    group.id
                  )}`}
                >
                  {!hasFailed ? (
                    <img
                      src={group.image}
                      alt={group.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [group.id]: true }))
                      }
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#082F49] via-[#0369A1] to-[#38BDF8] p-6 text-center text-white">
                      <p className="font-display text-lg font-extrabold">{group.category}</p>
                    </div>
                  )}
                </div>

                <div className="p-6 sm:p-8">
                  <div className="border-b border-[#E0F2FE] pb-5 dark:border-[#16405C]">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-xl font-extrabold tracking-[-0.015em] text-black dark:text-[#F0F9FF]">
                        {group.category}
                      </h3>
                      <span className="font-display text-xs font-bold tabular-nums text-black dark:text-[#38BDF8]">
                        {String(group.items.length).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-black dark:text-[#BAE6FD]/80">
                      {group.description}
                    </p>
                  </div>

                  <ul className={`mt-6 ${getListClass(group.id)}`}>
                    {group.items.map((item) => (
                      <li key={item.name} className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${getCheckTone(
                            group.id
                          )}`}
                        >
                          <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-display text-sm font-bold leading-snug text-black dark:text-[#F0F9FF]">
                            {item.name}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-black dark:text-[#BAE6FD]/75">
                            {item.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {group.proof && (
                    <div className="mt-8 border-t border-[#E0F2FE] pt-7 dark:border-[#16405C]">
                      <div className="flex items-center justify-between gap-4">
                        <p className="font-display text-base font-extrabold text-black dark:text-[#F0F9FF]">
                          {group.proof.label}
                        </p>
                        <button
                          type="button"
                          onClick={() => setLightboxProof(group.proof ?? null)}
                          className="arrea-btn inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#7DD3FC] bg-[#F0F9FF] px-4 text-xs font-bold text-black hover:border-[#0284C7] hover:bg-[#E0F2FE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] dark:border-[#1E5375] dark:bg-[#0F2F47] dark:text-[#7DD3FC] dark:hover:border-[#38BDF8]"
                        >
                          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{skills.expandButton}</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setLightboxProof(group.proof ?? null)}
                        aria-label={`${skills.expandAriaPrefix}: ${group.proof.label}`}
                        className="mt-4 block w-full max-w-2xl overflow-hidden rounded-[22px] border border-[#BAE6FD] bg-white p-3 text-left transition-all duration-300 hover:border-[#0284C7] hover:shadow-[0_24px_48px_-24px_rgba(2,132,199,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] sm:p-4 dark:border-[#16405C]"
                      >
                        <img
                          src={group.proof.imageUrl}
                          alt={group.proof.imageAlt}
                          className="h-auto w-full rounded-xl object-contain"
                        />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {lightboxProof && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxProof.label}
          onClick={() => setLightboxProof(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#061826]/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="fade-up relative w-full max-w-3xl rounded-[28px] border border-[#BAE6FD] bg-white p-5 shadow-2xl sm:p-7"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <p className="font-display text-lg font-extrabold text-black">
                {lightboxProof.label}
              </p>
              <button
                type="button"
                onClick={() => setLightboxProof(null)}
                aria-label={skills.closeLightboxAria}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#BAE6FD] bg-[#F0F9FF] text-black hover:bg-[#E0F2FE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <img
              src={lightboxProof.imageUrl}
              alt={lightboxProof.imageAlt}
              className="max-h-[75vh] w-full rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
