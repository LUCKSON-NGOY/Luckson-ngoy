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
      className="arrea-hero-bg relative flex min-h-[calc(100vh-10rem)] items-center overflow-hidden pt-28 pb-20 sm:pt-32"
    >
      <div className="relative mx-auto w-full max-w-4xl px-4 sm:px-6">
        <div className="fade-up relative overflow-hidden rounded-[32px] border border-[#ECE6DF] bg-white/95 px-6 py-16 text-center shadow-[0_40px_80px_-44px_rgba(5,4,9,0.28)] sm:px-12 sm:py-24 dark:border-[#241F32] dark:bg-[#12101A]/95 dark:shadow-[0_40px_80px_-44px_rgba(0,0,0,0.85)]">
          {/* Orbite décorative subtile */}
          <svg
            viewBox="0 0 240 240"
            fill="none"
            aria-hidden="true"
            className="orbit-ring pointer-events-none absolute -top-24 -right-24 h-64 w-64 opacity-40"
          >
            <circle
              cx="120"
              cy="120"
              r="105"
              stroke="#3B52E6"
              strokeWidth="1.5"
              strokeDasharray="8 12"
            />
            <circle cx="120" cy="15" r="5" fill="#3B52E6" />
          </svg>

          <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#ECEEFF] text-[#1D18A8] dark:bg-[#1D18A8]/20 dark:text-[#9AA6FF]">
            <BookOpen className="h-7 w-7" aria-hidden="true" />
          </div>

          <p className="font-display mt-6 text-xs font-bold tracking-[0.2em] text-[#1D18A8] uppercase dark:text-[#7C8BFF]">
            {copy.kicker}
          </p>

          <h1 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.025em] text-balance text-[#050409] sm:text-5xl dark:text-[#FBF6F1]">
            {copy.title}
          </h1>

          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-[#5C5866] dark:text-[#A9A3B5]">
            {copy.text}
          </p>

          <div className="mt-10">
            <button
              type="button"
              onClick={onBackHome}
              className="arrea-btn group inline-flex min-h-[52px] items-center gap-2 whitespace-nowrap rounded-full bg-[#1D18A8] px-7 text-sm font-bold text-white hover:bg-[#16128A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B52E6]"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <span>{copy.backButton}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
