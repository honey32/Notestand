import { useEffect, useState } from 'react';

// CSS でページを画面いっぱいに伸ばす前のビットマップは PDF 原寸なので、
// 実際の表示高さで描き直す。
export function useScoreHeight(pageElement: HTMLElement | null) {
  const [height, setHeight] = useState<number>();

  useEffect(() => {
    const score = pageElement?.closest('[data-score]');
    if (!(score instanceof HTMLElement)) return;
    const update = () => {
      const next = Math.floor(score.clientHeight);
      setHeight((prev) => (next > 0 && prev !== next ? next : prev));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(score);
    return () => observer.disconnect();
  }, [pageElement]);

  return height;
}
