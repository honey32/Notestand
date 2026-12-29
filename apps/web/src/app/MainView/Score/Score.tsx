import * as React from 'react';

import { LoadingSpinner } from '#app/_common/LoadingSpinner';
import { PdfDocument, useScoreLoader } from '#app/MainView/Score/pdf';

import { Swipeable } from './Swipeable';

import styles from './Score.module.scss';

type Props = {
  tuneId: string;
  shown: boolean;
};

export const Score: React.FC<Props> = ({ tuneId, shown }) => {
  const socreLoader = useScoreLoader(tuneId);
  const { completed, file } = socreLoader;

  return (
    <Swipeable
      className={styles.root}
      data-score=""
      hidden={!shown}
      tuneId={tuneId}
    >
      <div className={styles.loading} hidden={completed}>
        <LoadingSpinner />
      </div>
      {file && <PdfDocument {...socreLoader} />}
    </Swipeable>
  );
};
