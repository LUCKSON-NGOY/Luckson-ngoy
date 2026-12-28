import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { LocalizedContent } from '../data/translations';
import type { Language } from '../hooks/useLanguage';
import type { Theme } from '../hooks/useTheme';
import { BrandLogo } from './BrandLogo';

export interface NavItem {
  id: string;
  label: string;
}

interface NavbarProps {
  brandName: string;
  navItems: NavItem[];
  activeId: string;
  theme: Theme;
  lang: Language;
  copy: LocalizedContent['nav'];
  onToggleTheme: () => void;
  onChangeLanguage: (lang: Language) => void;
  onNavigate: (id: string) => void;
}

export function Navbar({
  brandName,
  navItems,
  activeId,
  theme,
  lang,
  copy,
  onToggleTheme,
  onChangeLanguage,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(1, Math.max(0, y / docHeight)));
      } else {
        setScrollProgress(0);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleEscape);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <header
      className={`theme-surface fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-shadow duration-300 ${
        scrolled
          ? 'border-[#ECE6DF] bg-white/95 shadow-[0_12px_32px_-20px_rgba(5,4,9,0.28)] dark:border-[#241F32] dark:bg-[#050409]/95 dark:shadow-[0_12px_32px_-16px_rgba(0,0,0,0.8)]'
          : 'border-[#ECE6DF]/80 bg-white/85 dark:border-[#1E1A2A]/80 dark:bg-[#050409]/85'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1 : Logo monogramme LN */}
        <a
          href="#accueil"
          onClick={(event) => {
            event.preventDefault();
            setMobileOpen(false);
            onNavigate('accueil');
          }}
          aria-label={copy.homeAria}
          title={brandName}
          className="group inline-flex shrink-0 items-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B52E6]"
        >
          <BrandLogo size="md" />
        </a>

        {/* Zone 2 : Navigation style Arréa (liens arrondis discrets) */}
        <nav aria-label={copy.mainAria} className="hidden items-center gap-1 md:flex lg:gap-1.5">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`font-display inline-flex min-h-[40px] shrink-0 items-center whitespace-nowrap rounded-full px-3.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B52E6] ${
                  isActive
                    ? 'bg-[#ECEEFF] text-[#1D18A8] dark:bg-[#1D18A8]/20 dark:text-[#9AA6FF]'
                    : 'text-[#16141C] hover:bg-[#FBF6F1] dark:text-[#E5E0EC] dark:hover:bg-[#171422]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3 : FR/EN, thème clair/sombre et burger animé */}
        <div className="flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label={copy.switchLangAria}
            className="theme-surface inline-flex h-10 shrink-0 items-center rounded-full border border-[#ECE6DF] bg-[#FBF6F1] p-1 dark:border-[#241F32] dark:bg-[#12101A]"
          >
            <button
              type="button"
              onClick={() => onChangeLanguage('fr')}
              aria-pressed={lang === 'fr'}
              className={`font-display h-8 shrink-0 whitespace-nowrap rounded-full px-2.5 text-xs font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#3B52E6] ${
                lang === 'fr'
                  ? 'bg-[#050409] text-white dark:bg-[#3B52E6] dark:text-white'
                  : 'text-[#5C5866] hover:text-[#16141C] dark:text-[#A9A3B5] dark:hover:text-white'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              aria-pressed={lang === 'en'}
              className={`font-display h-8 shrink-0 whitespace-nowrap rounded-full px-2.5 text-xs font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#3B52E6] ${
                lang === 'en'
                  ? 'bg-[#050409] text-white dark:bg-[#3B52E6] dark:text-white'
                  : 'text-[#5C5866] hover:text-[#16141C] dark:text-[#A9A3B5] dark:hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? copy.switchToLightAria : copy.switchToDarkAria}
            className="theme-surface inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#ECE6DF] bg-white px-3 text-xs font-semibold text-[#16141C] hover:border-[#1D18A8]/40 hover:bg-[#ECEEFF]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B52E6] dark:border-[#241F32] dark:bg-[#12101A] dark:text-[#FBF6F1] dark:hover:border-[#4F6BFF]/50 dark:hover:bg-[#1B1726]"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-[#7C8BFF]" aria-hidden="true" />
                <span className="hidden sm:inline">{copy.lightLabel}</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-[#251FC2]" aria-hidden="true" />
                <span className="hidden sm:inline">{copy.darkLabel}</span>
              </>
            )}
          </button>

          {/* Burger animé 3 lignes -> X style Arréa */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? copy.closeMenuAria : copy.openMenuAria}
            className="theme-surface inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#ECE6DF] bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B52E6] md:hidden dark:border-[#241F32] dark:bg-[#12101A]"
          >
            <span className="relative flex h-4 w-5 flex-col justify-between">
              <span
                className={`block h-0.5 w-full rounded-full bg-[#16141C] transition-all duration-300 dark:bg-[#FBF6F1] ${
                  mobileOpen ? 'translate-y-[7px] rotate-45' : ''
                }`}
              />
              <span
                className={`block h-0.5 w-full rounded-full bg-[#16141C] transition-all duration-200 dark:bg-[#FBF6F1] ${
                  mobileOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`block h-0.5 w-full rounded-full bg-[#16141C] transition-all duration-300 dark:bg-[#FBF6F1] ${
                  mobileOpen ? '-translate-y-[7px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Ligne fine de progression en dégradé Arréa (orange -> bleu) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
      >
        <div
          className="scroll-progress-bar h-full w-full bg-gradient-to-r from-[#251FC2] via-[#3B52E6] to-[#0284C7]"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Menu mobile animé */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          mobileOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav
          aria-label={copy.mobileAria}
          className="theme-surface border-t border-[#ECE6DF] bg-white px-4 py-3 shadow-[0_24px_48px_-24px_rgba(5,4,9,0.28)] dark:border-[#241F32] dark:bg-[#050409]"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    setMobileOpen(false);
                    onNavigate(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-display flex min-h-[48px] items-center justify-between rounded-2xl px-4 text-base font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#ECEEFF] text-[#1D18A8] dark:bg-[#1D18A8]/20 dark:text-[#9AA6FF]'
                      : 'text-[#16141C] hover:bg-[#FBF6F1] dark:text-[#E5E0EC] dark:hover:bg-[#171422]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-bold text-[#1D18A8] dark:text-[#9AA6FF]">
                      {copy.activeLabel}
                    </span>
                  )}
                </a>
              );
            })}
          </div>
        </nav>
      </div>
    </header>
  );
}
