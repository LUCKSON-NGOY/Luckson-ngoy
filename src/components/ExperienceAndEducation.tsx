import type { LocalizedContent } from '../data/translations';

interface ExperienceAndEducationProps {
  education: LocalizedContent['education'];
  languages: LocalizedContent['languages'];
}

export function ExperienceAndEducation({
  education,
  languages,
}: ExperienceAndEducationProps) {
  return (
    <section
      id="formation"
      className="reveal-section theme-surface border-t border-zinc-200/80 bg-zinc-50/70 py-16 sm:py-24 dark:border-zinc-800/80 dark:bg-zinc-950/60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Formation / Education */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium tabular-nums text-blue-600 dark:text-blue-400">
              04
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-balance text-zinc-950 sm:text-3xl dark:text-white">
              {education.title}
            </h2>

            <div className="theme-surface mt-6 divide-y divide-zinc-200/80 overflow-hidden rounded-2xl border border-zinc-200/90 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/90">
              {education.items.map((edu) => (
                <article
                  key={edu.id}
                  className="grid grid-cols-1 gap-2 p-6 transition-colors hover:bg-zinc-50/80 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:p-7 dark:hover:bg-zinc-800/40"
                >
                  <p className="font-mono text-sm font-semibold tabular-nums text-blue-600 sm:col-span-3 dark:text-blue-400">
                    {edu.year}
                  </p>
                  <div className="sm:col-span-9">
                    <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                      {edu.institution}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Langues / Languages */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium tabular-nums text-blue-600 dark:text-blue-400">
              05
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-balance text-zinc-950 sm:text-3xl dark:text-white">
              {languages.title}
            </h2>

            <div className="theme-surface mt-6 rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-7 dark:border-zinc-800 dark:bg-zinc-900/90">
              <ul className="space-y-5">
                {languages.items.map((lang) => (
                  <li key={lang.id}>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-display text-sm font-semibold text-zinc-950 dark:text-white">
                        {lang.name}
                      </span>
                      <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                        {lang.level}
                      </span>
                    </div>
                    <div
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800"
                    >
                      <div
                        className={`h-full rounded-full bg-blue-600 dark:bg-blue-500 ${lang.barWidth}`}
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
