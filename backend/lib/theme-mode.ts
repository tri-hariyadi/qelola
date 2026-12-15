export type ThemeMode = 'light' | 'dark' | 'system';
export type Accent = 'blue' | 'purple' | 'pink' | 'teal';
export type Language = 'id' | 'en';

export const THEME_COOKIE_NAME = 'mode';
export const ACCENT_COOKIE_NAME = 'accent';
export const LANGUAGE_COOKIE_NAME = 'lang';
export const THEME_COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

export function isValidTheme(value: unknown): value is ThemeMode {
  return value === 'light' || value === 'dark' || value === 'system';
}

export function isValidAccent(value: unknown): value is Accent {
  return value === 'blue' || value === 'purple' || value === 'pink' || value === 'teal';
}

export function isValidLang(value: unknown): value is Language {
  return value === 'id' || value === 'en';
}

/**
 * Returns an inline <script> body that runs BEFORE React hydrates.
 *
 * Why this prevents hydration mismatches:
 * - The server already rendered <html class="light"> or <html class="dark">
 *   based on the 'theme' cookie (see app/layout.tsx).
 * - If the cookie says 'light' or 'dark', server and client already agree —
 *   nothing to fix.
 * - If the cookie says 'system', the server can't know the OS preference
 *   (there's no way to read matchMedia on the server), so it renders a
 *   default. This script runs synchronously in <head>, before first paint,
 *   and corrects the class to match the real OS preference.
 * - Because this mutates the DOM directly (not through React) and happens
 *   before hydration, React never sees a mismatch between what it rendered
 *   and what's in the DOM — `suppressHydrationWarning` on <html>/<body>
 *   silences the one attribute React *does* notice it didn't set itself.
 */
export function buildThemeInitScript(cookieTheme: ThemeMode, cookieAccent: Accent) {
  return `
(function() {
  try {
    var mode = ${JSON.stringify(cookieTheme)};
    var accent = ${JSON.stringify(cookieAccent)};
    var root = document.documentElement;
    var resolved = mode;
    
    if (mode === 'system') {
      resolved = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    
    root.classList.remove('light', 'dark');
    root.classList.add(resolved);
    // root.style.colorScheme = resolved;
    
    root.dataset.modePreference = resolved;
    root.dataset.accentPreference = accent;
    root.dataset.langPreference = 'id';
  } catch (e) {}
})();
`.trim();
}
