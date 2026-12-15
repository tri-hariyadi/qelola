// hooks/use-edge-swipe.ts
import { useEffect } from 'react';

interface Options {
  enabled: boolean;
  onSwipeFromLeft?: () => void;
  onSwipeFromRight?: () => void;
  edge?: number; // px from the screen edge where a gesture may start
  distance?: number; // px of horizontal travel that counts as a swipe
}

function useEdgeSwipe({
  enabled,
  onSwipeFromLeft,
  onSwipeFromRight,
  edge = 24,
  distance = 60,
}: Options) {
  useEffect(() => {
    if (!enabled) return;

    let startX = 0;
    let startY = 0;
    let side: 'left' | 'right' | null = null;

    const onStart = (e: TouchEvent) => {
      const t = e.touches[0];
      startX = t.clientX;
      startY = t.clientY;

      if (t.clientX <= edge) side = 'left';
      else if (t.clientX >= window.innerWidth - edge) side = 'right';
      else side = null;
    };

    const onEnd = (e: TouchEvent) => {
      if (!side) return;

      const t = e.changedTouches[0];
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;

      // Must travel far enough and be mostly horizontal, so vertical scrolls don't trigger it
      const isHorizontalSwipe = Math.abs(dx) >= distance && Math.abs(dx) > Math.abs(dy) * 1.5;

      if (isHorizontalSwipe) {
        if (side === 'left' && dx > 0) onSwipeFromLeft?.();
        if (side === 'right' && dx < 0) onSwipeFromRight?.();
      }

      side = null;
    };

    document.addEventListener('touchstart', onStart, { passive: true });
    document.addEventListener('touchend', onEnd, { passive: true });

    return () => {
      document.removeEventListener('touchstart', onStart);
      document.removeEventListener('touchend', onEnd);
    };
  }, [enabled, onSwipeFromLeft, onSwipeFromRight, edge, distance]);
}

export default useEdgeSwipe;
