import { useEffect, useMemo, useState } from 'react';
import { pdfjs } from 'react-pdf';
import type { StoryObj } from '@storybook/react-vite';
import preview from '../../../../../../.storybook/preview';
import sampleUrl from '../sample-score.pdf?url';
import { PdfDocument } from './PdfView';
import scoresStyles from '../../Scores.module.scss';
import scoreStyles from '../../Score.module.scss';

type Theme = 'light' | 'dark' | 'sepia';

async function loadUrl(url: string) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`);
  }
  return new Uint8Array(await response.arrayBuffer());
}

function PdfStory() {
  const [theme, setTheme] = useState<Theme>('light');
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [sourceLabel, setSourceLabel] = useState('sample-score.pdf');
  const [numPages, setNumPages] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const body = document.body;
    if (theme === 'light') {
      delete body.dataset.uitheme;
    } else {
      body.dataset.uitheme = theme;
    }
    return () => {
      delete body.dataset.uitheme;
    };
  }, [theme]);

  useEffect(() => {
    let cancelled = false;
    loadUrl(sampleUrl)
      .then((data) => {
        if (!cancelled) {
          setBytes(data);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : String(err));
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const file = useMemo(() => (bytes ? { data: bytes } : null), [bytes]);
  const pages = useMemo(
    () => Array.from({ length: numPages }, (_, index) => index + 1),
    [numPages]
  );

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div
        style={{
          display: 'flex',
          gap: '0.75rem',
          alignItems: 'center',
          padding: '0.5rem 0.75rem',
          font: '14px sans-serif',
        }}
      >
        <label>
          PDF
          <input
            type="file"
            accept="application/pdf"
            style={{ marginLeft: '0.5rem' }}
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (!file) return;
              file.arrayBuffer().then((buffer) => {
                setSourceLabel(file.name);
                setNumPages(0);
                setError(null);
                setBytes(new Uint8Array(buffer));
              });
            }}
          />
        </label>
        <label>
          テーマ
          <select
            value={theme}
            style={{ marginLeft: '0.5rem' }}
            onChange={(event) => setTheme(event.target.value as Theme)}
          >
            <option value="light">ライト</option>
            <option value="dark">ダーク</option>
            <option value="sepia">セピア</option>
          </select>
        </label>
        <span>
          {sourceLabel}
          {numPages > 0 ? ` / ${numPages} pages` : ''}
        </span>
        {error && <span style={{ color: '#b00020' }}>{error}</span>}
      </div>
      <div style={{ position: 'relative', flex: 1, minHeight: 0 }}>
        <div className={scoresStyles.scores_container}>
          <div className={scoreStyles.score} data-score="">
            {file && (
              <PdfDocument
                file={file}
                pages={pages}
                onLoadSuccess={({ numPages: loaded }) => {
                  setNumPages(loaded);
                  setError(null);
                }}
                onLoadError={(err) => setError(err.message)}
              />
            )}
          </div>
        </div>
      </div>
      <div style={{ padding: '0.25rem 0.75rem', font: '12px sans-serif' }}>
        worker: {pdfjs.GlobalWorkerOptions.workerSrc || '(unset)'}
      </div>
    </div>
  );
}

const meta = preview.meta({
  title: 'pdf/PdfDocument',
  component: PdfDocument,
  parameters: { layout: 'fullscreen' },
});

// composite の宣言出力が Storybook の推論型を名前にできない。
export const ScoreLayout = meta.story({
  render: () => <PdfStory />,
}) as StoryObj;
