import { ArrowRight, MessageCircle } from 'lucide-react';
import type { LocalizedContent } from '../data/translations';

interface MidCtaBandProps {
  copy: LocalizedContent['midBand'];
}

export function MidCtaBand({ copy }: MidCtaBandProps) {
  return (
    <section className="reveal-section theme-surface bg-white py-16 sm:py-20 dark:bg-[#0B0912]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[32px] border border-[#ECE6DF] bg-[#FBF6F1] p-8 shadow-[0_32px_64px_-38px_rgba(5,4,9,0.2)] sm:p-12 dark:border-[#241F32] dark:bg-[#12101A]">
          {/* Courbe SVG décorative signature Arréa */}
          <svg
            viewBox="0 0 600 180"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -bottom-10 h-44 w-[420px] opacity-25 dark:opacity-35"
          >
            <path
              d="M 10 150 C 120 40 260 170 390 70 C 470 10 530 90 590 30"
              pathLength={1000}
              stroke="#3B52E6"
              strokeWidth="12"
              strokeLinecap="round"
              className="arrea-draw-stroke"
            />
          </svg>

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-display text-xs font-bold tracking-[0.2em] text-[#1D18A8] uppercase dark:text-[#7C8BFF]">
                {copy.kicker}
              </p>
              <h2 className="font-display mt-2.5 text-2xl font-extrabold tracking-[-0.02em] text-balance text-[#050409] sm:text-3xl dark:text-[#FBF6F1]">
                {copy.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C5866] sm:text-base dark:text-[#A9A3B5]">
                {copy.text}
              </p>
            </div>

            <a
              href="#contact"
              className="arrea-btn group inline-flex min-h-[52px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full bg-[#050409] px-7 text-sm font-bold text-white hover:bg-[#1E1A2A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B52E6] dark:bg-[#3B52E6] dark:text-white dark:hover:bg-[#4F6BFF]"
            >
              <span>{copy.button}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ToolsMarqueeProps {
  items: string[];
}

export function ToolsMarquee({ items }: ToolsMarqueeProps) {
  const loop = [...items, ...items];

  return (
    <section
      aria-hidden="true"
      className="reveal-section theme-surface overflow-hidden border-y border-[#ECE6DF] bg-[#FBF6F1] py-10 sm:py-12 dark:border-[#1E1A2A] dark:bg-[#050409]"
    >
      <div className="marquee-wrapper marquee-fade mx-auto max-w-6xl overflow-hidden">
        <div className="marquee-track-slow flex items-center">
          {loop.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="font-display inline-flex shrink-0 items-center gap-6 pr-6 text-base font-bold whitespace-nowrap text-[#3A3644] sm:text-lg dark:text-[#D5D0DE]"
            >
              <span>{item}</span>
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${
                  idx % 2 === 0 ? 'bg-[#3B52E6]' : 'bg-[#251FC2] dark:bg-[#A49EFF]'
                }`}
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

interface OrangeCtaBandProps {
  copy: LocalizedContent['orangeCta'];
  whatsappUrl: string;
}

export function OrangeCtaBand({ copy, whatsappUrl }: OrangeCtaBandProps) {
  return (
    <section className="reveal-section theme-surface bg-white py-16 sm:py-20 dark:bg-[#0B0912]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[#16128A] via-[#251FC2] to-[#3B52E6] px-7 py-12 text-white shadow-[0_36px_72px_-32px_rgba(29,24,168,0.45)] sm:px-14 sm:py-16"
        >
          {/* Roue géométrique Arréa en filigrane */}
          <svg
            viewBox="0 0 140 140"
            fill="none"
            aria-hidden="true"
            className="spin-fast pointer-events-none absolute -top-10 -right-10 h-44 w-44 opacity-20 sm:h-56 sm:w-56"
          >
            <g fill="none" stroke="#FFFFFF" strokeWidth="14">
              <path d="M62 18 A52 52 0 0 1 114 96" />
              <path d="M78 122 A52 52 0 0 1 18 76" />
            </g>
            <circle cx="70" cy="70" r="14" fill="#FFFFFF" />
          </svg>

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-display text-xs font-bold tracking-[0.2em] text-white/90 uppercase">
                {copy.kicker}
              </p>
              <h2 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.025em] text-balance text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
                {copy.title}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
                {copy.text}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="arrea-btn group inline-flex min-h-[54px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full bg-[#050409] px-7 text-sm font-bold text-white hover:bg-[#191624] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{copy.primaryButton}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="arrea-btn inline-flex min-h-[54px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border-2 border-white/60 bg-white/10 px-6 text-sm font-bold text-white backdrop-blur-sm hover:bg-white hover:text-[#1D18A8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{copy.whatsappButton}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
