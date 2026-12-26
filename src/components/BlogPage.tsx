import { ArrowLeft, BookOpen } from 'lucide-react';
import type { LocalizedContent } from '../data/translations';

interface BlogPageProps {
  copy: LocalizedContent['blogPage'];
  onBackHome: () => void;
}

export function BlogPage({ copy, onBackHome }: BlogPageProps) {
  return (
    <section
      id="blog"
      className="editorial-grid-bg relative flex min-h-[calc(100vh-10rem)] items-center pt-24 pb-20 sm:pt-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white to-transparent dark:from-[#050505]"
      />

      <div className="relative mx-auto w-full max-w-4xl px-4 sm:px-6">
        <div className="theme-surface rounded-2xl border border-zinc-200/90 bg-white/95 px-6 py-16 text-center shadow-xl shadow-zinc-950/[0.04] sm:px-12 sm:py-24 dark:border-zinc-800 dark:bg-zinc-900/90 dark:shadow-black/40">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
            <BookOpen className="h-7 w-7" aria-hidden="true" />
          </div>

          <p className="mt-6 text-xs font-medium tracking-wide text-blue-600 dark:text-blue-400">
            {copy.kicker}
          </p>

          <h1 className="font-display mt-3 text-3xl font-bold tracking-tight text-balance text-zinc-950 sm:text-5xl dark:text-white">
            {copy.title}
          </h1>

          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {copy.text}
          </p>

          <div className="mt-9">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-all hover:bg-blue-700 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{copy.backButton}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
