import * as React from 'react';
import { useState } from 'react';
import { useQueryParam } from '../../../scripts/state';
import { useScrollSave } from '../../../scripts/useSaveScroll';

type AppState = 'score' | 'album' | 'else';

const useTwin = <T>(initial: [T, T]) => {
  const [[last, current], setTwin] = useState(initial);
  const update = React.useCallback(
    (next: T) => setTwin(([, current]) => [current, next]),
    []
  );
  React.useDebugValue([last, current]);
  return [last, current, update] as const;
};

export const useTuneListScrollSave = () => {
  const [q] = useQueryParam();
  const [last, current, update] = useTwin<AppState>(['else', 'else']);

  React.useEffect(() => {
    if (q.has('score')) {
      update('score');
    } else if (q.has('album')) {
      update('album');
    } else {
      update('else');
    }
  }, [q.has('score'), q.has('album'), update]);

  const { startObservation, stopObservation, restore } = useScrollSave();

  React.useLayoutEffect(() => {
    if (current === 'album') {
      startObservation();
      if (last === 'score') {
        restore();
      }
    }
    return () => stopObservation();
  }, [last, current]);

  return stopObservation;
};
