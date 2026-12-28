import { useCallback, useEffect, useMemo, useState } from 'react';
import { DAO } from '../../../../_dao';
import { run } from '../../../../../_util/lazy';

export function useScoreLoader(tuneId: string) {
  const [file, setFile] = useState<{ data: Uint8Array }>(null);
  const [numPages, setNumPages] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    run(async () => {
      const data = await DAO.getTuneContent(tuneId);
      setFile({ data });
    });
  }, [tuneId]);

  const onLoadSuccess = useCallback(({ numPages }: { numPages: number }) => {
    setCompleted(true);
    setNumPages(numPages);
  }, []);

  const pages = useMemo(
    () => Array.from({ length: numPages }, (_, i) => i + 1),
    [numPages]
  );

  return { file, pages, completed, onLoadSuccess };
}
