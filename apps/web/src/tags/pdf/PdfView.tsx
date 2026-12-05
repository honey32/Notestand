import * as React from 'react';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { browser } from 'react-dom';
import { Document, Page, pdfjs } from 'react-pdf';

// Parcel がこのファイルをバンドルすると private field が壊れて worker が起動しない。
// copy:pdf-worker が public/app へそのまま置く。
if (typeof window !== 'undefined' && 'Worker' in window) {
  pdfjs.GlobalWorkerOptions.workerSrc = '/app/pdf.worker.min.mjs';
}

interface DocProps {
  file: { data: Uint8Array };
  onLoadSuccess: (p: { numPages: number }) => void;
  onLoadError?: (error: Error) => void;
  pages: number[];
}

// 現在の倍率でクエリを作り直すと、購読の入力に出力が戻る。
// 閾値は固定し、同じ MediaQueryList を購読と取得で使い回す。
const DEVICE_PIXEL_RATIO_THRESHOLDS = [3, 2.5, 2] as const;

function useDevicePixelRatio() {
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

// CSS でページを画面いっぱいに伸ばす前のビットマップは PDF 原寸なので、
// 実際の表示高さで描き直す。
function useScoreHeight(pageElement: HTMLElement | null) {
  const [height, setHeight] = useState<number>();

  useEffect(() => {
    const score = pageElement?.closest('.score');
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

export const PdfDocument: React.FC<DocProps> = React.memo(
  ({ pages, file, onLoadSuccess, onLoadError }) => {
    const [pageElement, setPageElement] = useState<HTMLDivElement | null>(null);
    const height = useScoreHeight(pageElement);
    const devicePixelRatio = useDevicePixelRatio();
    return (
      <Document
        file={file}
        onLoadSuccess={onLoadSuccess}
        onLoadError={onLoadError}
        suspense={false}
      >
        {pages.map((i) => (
          <Page
            key={i}
            pageNumber={i}
            height={height}
            devicePixelRatio={devicePixelRatio}
            inputRef={i === pages[0] ? setPageElement : undefined}
            renderAnnotationLayer={false}
            renderTextLayer={false}
          />
        ))}
      </Document>
    );
  }
);
