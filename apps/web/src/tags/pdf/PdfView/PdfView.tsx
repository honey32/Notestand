import * as React from 'react';
import { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { useDevicePixelRatio } from './useDevicePixelRatio';
import { useScoreHeight } from './useScoreHeight';
import styles from './PdfView.module.scss';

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

/** @public */
export const PdfDocument: React.FC<DocProps> = React.memo(
  ({ pages, file, onLoadSuccess, onLoadError }) => {
    const [pageElement, setPageElement] = useState<HTMLDivElement | null>(null);
    const height = useScoreHeight(pageElement);
    const devicePixelRatio = useDevicePixelRatio();
    return (
      <Document
        className={styles.document}
        file={file}
        onLoadSuccess={onLoadSuccess}
        onLoadError={onLoadError}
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
