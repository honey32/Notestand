/// <reference path="../../../scripts/wakelock.d.ts"/>
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { useQueryParam } from '../../../scripts/state';

export function useWakeLock() {
  const lockRef = useRef<WakeLockSentinel | undefined>(undefined);
  const { search } = useLocation();
  const [q] = useQueryParam();
  useEffect(() => {
    const score = q.get('score');
    if (score && !lockRef.current) {
      if ('wakeLock' in window.navigator) {
        navigator.wakeLock.request('screen').then((wl) => {
          lockRef.current = wl;
        });
      }
    }
    if (!score && lockRef.current) {
      lockRef.current.release();
      lockRef.current = undefined;
    }
  }, [search]);
}
