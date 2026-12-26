import * as React from 'react';
import { PdfDocument, useScoreLoader } from '../pdf/Document/Document';
import { LoadingSpinnerWrapper } from './LoadingSpinnerWrapper';
import { Swipeable } from './Swipeable';
import styles from './Score.module.scss';

type ScoreProps = {
  tuneId: string;
  shown: boolean;
};

export const Score: React.FC<ScoreProps> = ({ tuneId, shown }) => {
  const socreLoader = useScoreLoader(tuneId);
  const { completed, file } = socreLoader;

  return (
    <Swipeable
      className={styles.score}
      data-score=""
      hidden={!shown}
      tuneId={tuneId}
    >
      <LoadingSpinnerWrapper hidden={completed} />
      {file && <PdfDocument {...socreLoader} />}
    </Swipeable>
  );
};
