import * as React from 'react';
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

export const PdfDocument: React.FC<DocProps> = React.memo(
  ({ pages, file, onLoadSuccess, onLoadError }) => {
    console.log('rerender');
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
            renderAnnotationLayer={false}
            renderTextLayer={false}
          />
        ))}
      </Document>
    );
  }
);
