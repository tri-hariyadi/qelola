'use server';

import { cookies } from 'next/headers';

import {
  Accent,
  ACCENT_COOKIE_NAME,
  isValidAccent,
  isValidLang,
  isValidTheme,
  Language,
  LANGUAGE_COOKIE_NAME,
  THEME_COOKIE_MAX_AGE,
  THEME_COOKIE_NAME,
  ThemeMode,
} from '@lib/theme-mode';

/**
 * Persists the user's theme choice as an httpOnly-free, readable cookie
 * so the NEXT server render already knows the right theme
 * (no flash of unstyled/wrong theme on reload or navigation).
 *
 * This is a Server Action — it can be called directly from Client
 * Components (see components/theme-provider.tsx) without an API route.
 */
export async function setThemeAction(theme: ThemeMode) {
  if (!isValidTheme(theme)) {
    throw new Error(`Invalid theme value: ${theme}`);
  }

  const cookieStore = await cookies();
  cookieStore.set(THEME_COOKIE_NAME, theme, {
    maxAge: THEME_COOKIE_MAX_AGE,
    path: '/',
    sameSite: 'lax',
    // no httpOnly: the init script in the <head> needs to read... actually
    // it doesn't read the cookie client-side (the server passes the value
    // in via the script body), so httpOnly: true is fine too if you prefer.
  });

  return { theme };
}

export async function setAccentAction(accent: Accent) {
  if (!isValidAccent(accent)) {
    throw new Error(`Invalid accent value: ${accent}`);
  }

  const cookieStore = await cookies();
  cookieStore.set(ACCENT_COOKIE_NAME, accent, {
    maxAge: THEME_COOKIE_MAX_AGE,
    path: '/',
    sameSite: 'lax',
    // no httpOnly: the init script in the <head> needs to read... actually
    // it doesn't read the cookie client-side (the server passes the value
    // in via the script body), so httpOnly: true is fine too if you prefer.
  });

  return { accent };
}

export async function setLanguage(lang: Language) {
  if (!isValidLang(lang)) {
    throw new Error(`Invalid accent value: ${lang}`);
  }

  const cookieStore = await cookies();
  cookieStore.set(LANGUAGE_COOKIE_NAME, lang, {
    maxAge: THEME_COOKIE_MAX_AGE,
    path: '/',
    sameSite: 'lax',
  });

  return { lang };
}
