import * as React from 'react';
import { Activity } from 'react';

import { useOpenScores, useQueryParam } from '#app/_stores';

import { PopupMessageProvider } from './PopupMessage';
import { Score } from './Score';
import { useWakeLock } from './useWakeLock';

import styles from './Scores.module.scss';

export const Scores: React.FC = () => {
  useWakeLock();
  const [q] = useQueryParam();
  const scores = useOpenScores();
  const scoreShown = q.has('score');
  const isScoreShown = (id: string) => q.get('score') === id;

  return (
    <Activity mode={scoreShown ? 'visible' : 'hidden'}>
      <PopupMessageProvider>
        <div className={styles.root}>
          {scores.map((tune) => (
            <Score
              key={tune.id}
              tuneId={tune.id}
              shown={isScoreShown(tune.id)}
            />
          ))}
        </div>
      </PopupMessageProvider>
    </Activity>
  );
};
