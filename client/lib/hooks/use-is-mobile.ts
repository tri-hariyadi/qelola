import { useSyncExternalStore } from 'react';

const QUERY = '(max-width: 1023px)'; // matches Tailwind's `lg` breakpoint

const subscribe = (cb: () => void) => {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener('change', cb);
  return () => mql.removeEventListener('change', cb);
};

function useIsMobile() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false, // server snapshot: assume desktop
  );
}

export default useIsMobile;
