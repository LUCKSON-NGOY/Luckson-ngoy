import { useEffect, useState } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => {
      setPrefersReduced(event.matches);
    };
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  return prefersReduced;
}

export function useTypewriter(
  words: string[],
  prefersReducedMotion: boolean,
  typingSpeed = 62,
  deletingSpeed = 34,
  pauseDuration = 1600
): string {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || words.length === 0) {
      return;
    }

    const currentWord = words[wordIndex % words.length];

    if (!isDeleting && charIndex >= currentWord.length) {
      const pauseTimer = window.setTimeout(() => {
        setCharIndex(currentWord.length);
        setIsDeleting(true);
      }, pauseDuration);
      return () => window.clearTimeout(pauseTimer);
    }

    if (isDeleting && charIndex === 0) {
      const nextTimer = window.setTimeout(() => {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }, 260);
      return () => window.clearTimeout(nextTimer);
    }

    const stepTimer = window.setTimeout(
      () => {
        setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => window.clearTimeout(stepTimer);
  }, [
    words,
    wordIndex,
    charIndex,
    isDeleting,
    prefersReducedMotion,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
  ]);

  if (prefersReducedMotion || words.length === 0) {
    return words.join(' · ');
  }

  const currentWord = words[wordIndex % words.length];
  const safeCharIndex = Math.min(charIndex, currentWord.length);
  return currentWord.slice(0, safeCharIndex);
}
