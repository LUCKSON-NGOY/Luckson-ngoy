import { useCallback, useEffect, useMemo, useState } from 'react';
import { AboutAndServices } from './components/AboutAndServices';
import { BlogPage } from './components/BlogPage';
import { BrandLogo } from './components/BrandLogo';
import { ContactSection } from './components/ContactSection';
import { ExperienceAndEducation } from './components/ExperienceAndEducation';
import { Hero } from './components/Hero';
import { Navbar, type NavItem } from './components/Navbar';
import { OptionalShowcase } from './components/OptionalShowcase';
import { SkillsSection } from './components/SkillsSection';
import { CONTENT } from './data/translations';
import { useLanguage } from './hooks/useLanguage';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useTheme } from './hooks/useTheme';

type ViewMode = 'home' | 'blog';

function getInitialView(): ViewMode {
  if (typeof window === 'undefined') return 'home';
  return window.location.hash === '#blog' ? 'blog' : 'home';
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang } = useLanguage();
  const [view, setView] = useState<ViewMode>(getInitialView);

  const content = CONTENT[lang];

  const navItems = useMemo<NavItem[]>(() => {
    const base: NavItem[] = [
      { id: 'a-propos', label: content.nav.links.about },
      { id: 'services', label: content.nav.links.services },
      { id: 'competences', label: content.nav.links.skills },
      { id: 'formation', label: content.nav.links.education },
    ];

    if (content.optional.projects.length > 0) {
      base.push({ id: 'projets', label: content.nav.links.projects });
    }

    base.push({ id: 'blog', label: content.nav.links.blog });
    base.push({ id: 'contact', label: content.nav.links.contact });
    return base;
  }, [content]);

  const observedSectionIds = useMemo(
    () =>
      view === 'home'
        ? ['accueil', ...navItems.filter((item) => item.id !== 'blog').map((item) => item.id)]
        : [],
    [navItems, view]
  );

  const scrollActiveId = useScrollSpy(observedSectionIds, 'accueil');
  const activeId = view === 'blog' ? 'blog' : scrollActiveId;

  useEffect(() => {
    if (view !== 'home') return;
    const targets = Array.from(document.querySelectorAll<HTMLElement>('.reveal-section'));
    if (targets.length === 0) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [view]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#blog') {
        setView('blog');
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        setView('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = useCallback(
    (id: string) => {
      if (id === 'blog') {
        setView('blog');
        window.history.pushState(null, '', '#blog');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const scrollToTarget = () => {
        if (id === 'accueil') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };

      if (view !== 'home') {
        setView('home');
        window.history.pushState(null, '', `#${id}`);
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(scrollToTarget);
        });
      } else {
        window.history.replaceState(null, '', `#${id}`);
        scrollToTarget();
      }
    },
    [view]
  );

  return (
    <div className="theme-surface min-h-screen bg-white text-zinc-950 dark:bg-[#050505] dark:text-zinc-50">
      <Navbar
        brandName={content.identity.name}
        navItems={navItems}
        activeId={activeId}
        theme={theme}
        lang={lang}
        copy={content.nav}
        onToggleTheme={toggleTheme}
        onChangeLanguage={setLang}
        onNavigate={handleNavigate}
      />

      <main>
        {view === 'blog' ? (
          <BlogPage
            copy={content.blogPage}
            onBackHome={() => handleNavigate('accueil')}
          />
        ) : (
          <>
            <Hero identity={content.identity} location={content.contact.location} />
            <AboutAndServices about={content.about} services={content.services} />
            <SkillsSection skills={content.skills} />
            <ExperienceAndEducation
              education={content.education}
              languages={content.languages}
            />
            <OptionalShowcase optional={content.optional} />
            <ContactSection contact={content.contact} />
          </>
        )}
      </main>

      <footer className="theme-surface border-t border-zinc-200/80 bg-zinc-50/70 py-10 dark:border-zinc-800/80 dark:bg-zinc-950/60">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <a
              href="#accueil"
              onClick={(event) => {
                event.preventDefault();
                handleNavigate('accueil');
              }}
              aria-label={content.nav.homeAria}
              className="group inline-flex shrink-0 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            >
              <BrandLogo size="sm" />
            </a>
            <div>
              <p className="font-display text-sm font-bold text-zinc-950 dark:text-white">
                {content.identity.name}
              </p>
              <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                {content.contact.location}
                <span aria-hidden="true" className="mx-2 text-zinc-300 dark:text-zinc-700">
                  ·
                </span>
                {content.contact.email}
              </p>
            </div>
          </div>

          <nav aria-label={content.nav.footerAria} className="flex flex-wrap items-center gap-5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  handleNavigate(item.id);
                }}
                className="transition-colors hover:text-blue-600 dark:hover:text-blue-400"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#accueil"
            onClick={(event) => {
              event.preventDefault();
              handleNavigate('accueil');
            }}
            className="text-xs font-semibold text-zinc-700 transition-colors hover:text-blue-600 dark:text-zinc-300 dark:hover:text-blue-400"
          >
            © {new Date().getFullYear()} · {content.footer.backToTop}
          </a>
        </div>
      </footer>
    </div>
  );
}
