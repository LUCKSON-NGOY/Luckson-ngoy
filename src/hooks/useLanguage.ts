import { useEffect, useState } from 'react';

export type Language = 'fr' | 'en';

const LANG_STORAGE_KEY = 'luckson-portfolio-lang';

const SEO_BY_LANG: Record<
  Language,
  { title: string; description: string; locale: string }
> = {
  fr: {
    title: 'Luckson Ngoy — Webmaster, Dev Web & RH',
    description:
      'Luckson Ngoy à Lubumbashi, RDC : sites WordPress, SaaS, SEO, YouTube, IA et gestion des ressources humaines. Contactez-moi pour vos projets web et RH.',
    locale: 'fr_FR',
  },
  en: {
    title: 'Luckson Ngoy — Webmaster, Web Dev & HR',
    description:
      'Luckson Ngoy in Lubumbashi, DRC: WordPress sites, SaaS, SEO, YouTube, AI, and human resources management. Get in touch for your web and HR projects.',
    locale: 'en_US',
  },
};

function setMetaContent(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute('content', content);
}

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'fr';
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'fr' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'fr';
}

export function useLanguage() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    const seo = SEO_BY_LANG[lang];
    document.documentElement.lang = lang;
    document.title = seo.title;
    setMetaContent('meta[name="description"]', seo.description);
    setMetaContent('meta[property="og:title"]', seo.title);
    setMetaContent('meta[property="og:description"]', seo.description);
    setMetaContent('meta[property="og:locale"]', seo.locale);
    setMetaContent('meta[name="twitter:title"]', seo.title);
    setMetaContent('meta[name="twitter:description"]', seo.description);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'fr' ? 'en' : 'fr'));
  };

  return { lang, setLang, toggleLanguage };
}
