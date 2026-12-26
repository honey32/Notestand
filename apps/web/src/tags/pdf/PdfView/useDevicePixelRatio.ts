import * as React from 'react';
import { useState, useSyncExternalStore } from 'react';
import { browser } from 'react-dom';

// 現在の倍率でクエリを作り直すと、購読の入力に出力が戻る。
// 閾値は固定し、同じ MediaQueryList を購読と取得で使い回す。
const DEVICE_PIXEL_RATIO_THRESHOLDS = [3, 2.5, 2] as const;

export function useDevicePixelRatio() {
  React.use(browser());

  const [devicePixelRatioMedias] = useState(
    DEVICE_PIXEL_RATIO_THRESHOLDS.map((ratio) => ({
      ratio,
      media: window.matchMedia(`(min-resolution: ${ratio}dppx)`),
    }))
  );

  return useSyncExternalStore(
    (onStoreChange) => {
      const ac = new AbortController();
      for (const { media } of devicePixelRatioMedias) {
        media.addEventListener('change', onStoreChange, { signal: ac.signal });
      }
      return () => {
        ac.abort();
      };
    },
    () => window.devicePixelRatio
  );
}
