'use client';

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { useRouter } from 'next/navigation';

import { languageStore } from '@/client/lib/language-store';
import { setAccentAction, setLanguage, setThemeAction } from '@actions/theme';
import { Accent, Language, ThemeMode } from '@lib/theme-mode';

type ResolvedThemeMode = 'light' | 'dark';

interface ThemeContextValue {
  /** The user's stored preference: 'light' | 'dark' | 'system' */
  mode: ThemeMode;
  accent: Accent;
  lang: Language;
  /** The actual applied theme: 'light' | 'dark' (system resolved) */
  // resolvedThemeMode: ResolvedThemeMode;
  setMode: (mode: ThemeMode) => void;
  setAccent: (accent: Accent) => void;
  setLang: (lang: Language) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const THEME_COLORS = {
  light: '#ffffff',
  dark: '#0A0A0A',
};

function getSystemMode(): ResolvedThemeMode {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyThemeClass(resolved: ResolvedThemeMode) {
  const root = document.documentElement;
  root.classList.remove('light', 'dark');
  root.classList.add(resolved);
  // root.style.colorScheme = resolved;

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', THEME_COLORS[resolved]);
}

export function ThemeProvider({
  children,
  initialMode,
  initialAccent,
  initialLanguage,
}: Readonly<{
  children: ReactNode;
  initialMode: ThemeMode;
  initialAccent: Accent;
  initialLanguage: Language;
}>) {
  const [mode, setModeState] = useState<ThemeMode>(initialMode);
  const [accent, setAccentState] = useState<Accent>(initialAccent);
  const [lang, setLangState] = useState<Language>(() => {
    languageStore.set(initialLanguage);
    return initialLanguage;
  });

  const router = useRouter();

  const setMode = useCallback(
    (next: ThemeMode) => {
      setModeState(next);
      const resolved = next === 'system' ? getSystemMode() : next;
      applyThemeClass(resolved);
      document.documentElement.dataset.modePreference = resolved;

      setThemeAction(next)
        .then(() => {
          router.refresh();
        })
        .catch(() => {
          // Non-fatal: theme still works for this session even if the
          // cookie write (and therefore the refresh) fails (e.g. offline).
        });
    },
    [router],
  );

  const setAccent = useCallback(
    (next: Accent) => {
      setAccentState(next);
      document.documentElement.dataset.accentPreference = next;

      setAccentAction(next)
        .then(() => {
          router.refresh();
        })
        .catch(() => {
          // Non-fatal: theme still works for this session even if the
          // cookie write (and therefore the refresh) fails (e.g. offline).
        });
    },
    [router],
  );

  const setLang = useCallback(
    (next: Language) => {
      languageStore.set(next);
      setLangState(next);

      setLanguage(next)
        .then(() => {
          window.location.reload();
          router.refresh();
        })
        .catch(() => {});
    },
    [router],
  );

  useEffect(() => {
    if (mode !== 'system') return;

    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      const resolved = getSystemMode();
      applyThemeClass(resolved);
    };

    mql.addEventListener('change', handleChange);

    return () => mql.removeEventListener('change', handleChange);
  }, [mode]);

  const value = useMemo(
    () => ({ mode, accent, lang, setMode, setAccent, setLang }),
    [mode, accent, lang, setMode, setAccent, setLang],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a <ThemeProvider>');
  }
  return ctx;
}
