import { cookies } from 'next/headers';

import ThemeToggle from '@/client/components/theme-toggle';
import { isValidTheme, THEME_COOKIE_NAME, ThemeMode } from '@lib/theme-mode';

// This is a SERVER COMPONENT. It can read the stored preference directly
// from the cookie for its own logic (e.g. picking an image variant),
// without needing any client-side JS.
export default async function HomePage() {
  const cookieStore = await cookies();
  const cookieValue = cookieStore.get(THEME_COOKIE_NAME)?.value;
  const storedPreference: ThemeMode = isValidTheme(cookieValue) ? cookieValue : 'system';

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-6 p-8 bg-dark-main text-neutral-900 dark:text-neutral-50">
      <h1 className="text-2xl font-semibold">Dark / Light / System Theme</h1>

      <p className="text-center text-sm text-theme-txt-default">
        Server-read cookie preference: <span className="font-mono">{storedPreference}</span>
      </p>

      <div className="w-20 h-20 bg-theme-bg-gradient">
        <span>Add Account</span>
      </div>

      {/* Client Component — needs interactivity, so it's the only client
          boundary on this page. */}
      <ThemeToggle />

      <p className="max-w-md text-center text-sm text-neutral-500 dark:text-neutral-400">
        Refresh the page, close and reopen the tab, or navigate away and back — the theme persists
        via a cookie, with zero flash and zero hydration warnings.
      </p>
    </main>
  );
}
