import { useEffect } from 'react';

import { useCurrentScoreId } from '#app/_stores';

export function useWakeLock() {
  const score = useCurrentScoreId();
  useEffect(() => {
    if (!score || !('wakeLock' in window.navigator)) {
      return;
    }

    let cancelled = false;
    let sentinel: WakeLockSentinel | undefined;

    void navigator.wakeLock.request('screen').then((wl) => {
      if (cancelled) {
        void wl.release();
        return;
      }
      sentinel = wl;
    });

    return () => {
      cancelled = true;
      void sentinel?.release();
    };
  }, [score]);
}
