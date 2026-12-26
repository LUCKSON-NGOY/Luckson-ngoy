import { Menu, Moon, Sun, X } from 'lucide-react';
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
      className={`theme-surface fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-shadow duration-200 ${
        scrolled
          ? 'border-zinc-200 bg-white/95 shadow-sm shadow-zinc-950/[0.04] dark:border-zinc-800 dark:bg-[#050505]/95 dark:shadow-black/30'
          : 'border-zinc-200/70 bg-white/85 dark:border-zinc-800/70 dark:bg-[#050505]/85'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:gap-8">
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
          className="group inline-flex shrink-0 items-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          <BrandLogo size="md" />
        </a>

        {/* Zone 2 : Liens de navigation concis sur une ligne */}
        <nav aria-label={copy.mainAria} className="hidden items-center gap-5 md:flex lg:gap-7">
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
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
                  isActive
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-blue-600 transition-transform duration-200 dark:bg-blue-400 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3 : Sélecteur FR/EN, bouton thème clair/sombre et menu mobile */}
        <div className="flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label={copy.switchLangAria}
            className="theme-surface inline-flex h-10 shrink-0 items-center rounded-lg border border-zinc-200 bg-zinc-50 p-1 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <button
              type="button"
              onClick={() => onChangeLanguage('fr')}
              aria-pressed={lang === 'fr'}
              className={`h-8 shrink-0 whitespace-nowrap rounded-md px-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${
                lang === 'fr'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              aria-pressed={lang === 'en'}
              className={`h-8 shrink-0 whitespace-nowrap rounded-md px-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${
                lang === 'en'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? copy.switchToLightAria : copy.switchToDarkAria}
            className="theme-surface inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-medium text-zinc-900 hover:border-blue-600/50 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:px-3 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-blue-500/50 dark:hover:bg-zinc-800"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span className="hidden sm:inline">{copy.lightLabel}</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-blue-600" aria-hidden="true" />
                <span className="hidden sm:inline">{copy.darkLabel}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? copy.closeMenuAria : copy.openMenuAria}
            className="theme-surface inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-900 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 md:hidden dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Barre fine de progression de lecture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent"
      >
        <div
          className="scroll-progress-bar h-full w-full bg-blue-600 dark:bg-blue-500"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Menu mobile dépliant */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label={copy.mobileAria}
          className="theme-surface border-t border-zinc-200 bg-white px-4 py-3 md:hidden dark:border-zinc-800 dark:bg-[#050505]"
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
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400'
                      : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                      {copy.activeLabel}
                    </span>
                  )}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
