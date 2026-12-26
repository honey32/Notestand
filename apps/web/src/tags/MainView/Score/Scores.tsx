import * as React from 'react';
import { useOpenScores, usePopupMessage } from '../../../scripts/scores';
import { useQueryParam } from '../../../scripts/state';
import { PopupMessage } from './PopupMessage';
import { Score } from './Score';
import { useWakeLock } from './useWakeLock';
import styles from './Scores.module.scss';

export const Scores: React.FC = () => {
  useWakeLock();
  const msg = usePopupMessage();
  const [q] = useQueryParam();
  const scores = useOpenScores();
  const isScoreShown = (id: string) => q.get('score') === id;

  return (
    <div className={styles.scores_container} hidden={!q.has('score')}>
      {scores.map((tune) => (
        <Score key={tune.id} tuneId={tune.id} shown={isScoreShown(tune.id)} />
      ))}
      <PopupMessage msg={msg} />
    </div>
  );
};
