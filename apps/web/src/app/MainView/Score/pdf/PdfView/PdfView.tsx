import * as React from 'react';
import { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { LoadingSpinner } from '../../../../_common/LoadingSpinner/LoadingSpinner';
import { useDevicePixelRatio } from './useDevicePixelRatio';
import { useScoreHeight } from './useScoreHeight';
import styles from './PdfView.module.scss';

// Parcel がこのファイルをバンドルすると private field が壊れて worker が起動しない。
// copy:pdf-worker が public/app へそのまま置く。
if (typeof window !== 'undefined' && 'Worker' in window) {
  pdfjs.GlobalWorkerOptions.workerSrc = '/app/pdf.worker.min.mjs';
}

// pdfjs 6 は JBIG2 / JPEG2000 の復号に wasmUrl が必要。末尾スラッシュ必須。
// copy:pdf-wasm と copy:cmaps が public/app へ置く。
const pdfOptions = {
  cMapUrl: '/app/cmaps/',
  wasmUrl: '/app/wasm/',
};

type Props = {
  file: { data: Uint8Array };
  onLoadSuccess: (p: { numPages: number }) => void;
  onLoadError?: (error: Error) => void;
  pages: number[];
};

export const PdfDocument: React.FC<Props> = React.memo(
  ({ pages, file, onLoadSuccess, onLoadError }) => {
    const [pageElement, setPageElement] = useState<HTMLDivElement | null>(null);
    const height = useScoreHeight(pageElement);
    const devicePixelRatio = useDevicePixelRatio();
    return (
      <Document
        className={styles.root}
        file={file}
        options={pdfOptions}
        onLoadSuccess={onLoadSuccess}
        onLoadError={onLoadError}
        // デフォルトは左上のテキスト。スピナーは出現を遅らせるので、すぐ描けば何も出ない。
        loading={<LoadingSpinner contained />}
        suspense={false}
      >
        {pages.map((i) => (
          <Page
            className={styles.page}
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
