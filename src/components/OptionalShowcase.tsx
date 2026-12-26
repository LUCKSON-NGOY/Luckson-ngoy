import { ArrowUpRight } from 'lucide-react';
import type { LocalizedContent } from '../data/translations';

interface OptionalShowcaseProps {
  optional: LocalizedContent['optional'];
}

export function OptionalShowcase({ optional }: OptionalShowcaseProps) {
  const hasProjects = optional.projects.length > 0;
  const hasBlog = optional.blog.length > 0;

  if (!hasProjects && !hasBlog) {
    return null;
  }

  return (
    <>
      {hasProjects && (
        <section
          id="projets"
          className="reveal-section theme-surface border-t border-zinc-200/80 py-16 sm:py-20 dark:border-zinc-800/80"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
              {optional.projectsTitle}
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {optional.projects.map((project) => (
                <a
                  key={project.name}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-card group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6 hover:border-blue-600/40 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/90"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
                        {project.name}
                      </h3>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {project.description}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {hasBlog && (
        <section
          id="blog-articles"
          className="reveal-section theme-surface border-t border-zinc-200/80 bg-zinc-50/70 py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-950/60"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
              {optional.blogTitle}
            </h2>
            <div className="mt-8 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/90">
              {optional.blog.map((post) => (
                <a
                  key={post.url}
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 p-5 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/60"
                >
                  <div>
                    <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-white">
                      {post.title}
                    </h3>
                    {post.date && (
                      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                        {post.date}
                      </p>
                    )}
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
