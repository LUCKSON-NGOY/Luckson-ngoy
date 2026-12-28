import { ExternalLink } from 'lucide-react';
import type { LocalizedContent } from '../data/translations';

interface EducationSectionProps {
  education: LocalizedContent['education'];
}

export function EducationSection({ education }: EducationSectionProps) {
  return (
    <section
      id="formation"
      className="reveal-section theme-surface bg-white py-20 sm:py-28 dark:bg-[#0B0912]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-display text-xs font-bold tracking-[0.2em] text-[#1D18A8] uppercase dark:text-[#7C8BFF]">
              04
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.025em] text-balance text-[#050409] sm:text-5xl dark:text-[#FBF6F1]">
              {education.title}
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="theme-surface divide-y divide-[#ECE6DF] overflow-hidden rounded-[28px] border border-[#ECE6DF] bg-[#FBF6F1] dark:divide-[#241F32] dark:border-[#241F32] dark:bg-[#12101A]">
              {education.items.map((edu) => (
                <article
                  key={edu.id}
                  className="grid grid-cols-1 gap-3 p-7 transition-colors duration-200 hover:bg-[#ECEEFF]/55 sm:grid-cols-12 sm:items-center sm:gap-6 sm:p-8 dark:hover:bg-[#1A1626]"
                >
                  <p className="font-display text-sm font-extrabold uppercase tracking-[0.06em] tabular-nums text-[#1D18A8] sm:col-span-3 dark:text-[#7C8BFF]">
                    {edu.year}
                  </p>
                  <div className="flex flex-col gap-4 sm:col-span-9 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#050409] dark:text-[#FBF6F1]">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm text-[#5C5866] dark:text-[#A9A3B5]">
                        {edu.institution}
                      </p>
                    </div>

                    {edu.certificateUrl && (
                      <a
                        href={edu.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="arrea-btn group inline-flex min-h-[42px] w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#1D18A8] px-5 text-xs font-bold text-white hover:bg-[#16128A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B52E6] dark:bg-[#3B52E6] dark:hover:bg-[#4F6BFF]"
                      >
                        <span>{education.verifyCertificateLabel}</span>
                        <ExternalLink
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
