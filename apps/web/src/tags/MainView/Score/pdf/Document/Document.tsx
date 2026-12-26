import * as React from 'react';
import { useEffect, useState } from 'react';
import { DAO } from '../../../../../scripts/dao/dao';
import { run } from '../../../../../scripts/_util/lazy';

/** @public */
export { PdfDocument } from '../PdfView/PdfView';

/** @public */
export function useScoreLoader(tuneId: string) {
  const file = useTuneContent(tuneId);
  const { numPages, completed, onLoadSuccess } = useLoadingState(tuneId);
  const pages = usePageIndices(numPages);
  return { file, pages, completed, onLoadSuccess };
}

interface DocumentFile {
  data: Uint8Array;
}
function useTuneContent(tuneId: string) {
  const [file, setFile] = useState<DocumentFile>(null);
  useEffect(() => {
    run(async () => {
      const data = await DAO.getTuneContent(tuneId);
      setFile({ data });
    });
  }, [tuneId]);
  return file;
}

function useLoadingState(tuneId: string) {
  const [numPages, setNumPages] = useState(0);
  const [completed, setCompleted] = useState(false);

  const _onLoadSuccess = ({ numPages }: { numPages: number }) => {
    setCompleted(true);
    setNumPages(numPages);
  };
  const onLoadSuccess = React.useCallback(_onLoadSuccess, [tuneId]);
  return { numPages, completed, onLoadSuccess };
}

function usePageIndices(num: number) {
  return React.useMemo(() => {
    function* range() {
      for (let i = 0; i < num; i++) {
        yield i + 1;
      }
    }
    return Array.from(range());
  }, [num]);
}
