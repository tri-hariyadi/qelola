'use client';

import { useEffect } from 'react';

import { debug } from 'nextjs-mobile-dev-console';

export default function ThemeMetaLogger() {
  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      debug.terminal('theme-color meta', meta.getAttribute('content'));
    } else {
      debug.terminal('theme-color meta not found');
    }
  }, []);

  return null;
}
