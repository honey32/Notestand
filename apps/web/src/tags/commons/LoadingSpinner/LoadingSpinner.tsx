import * as React from 'react';
import styles from './LoadingSpinner.module.scss';

type Props = {
  contained?: boolean;
};

/** @public */
export const LoadingSpinner: React.FC<Props> = ({ contained = false }) => {
  return (
    <div
      className={styles.loading_spinner}
      data-contained={contained ? '' : undefined}
    >
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className={styles.loading_spinner_dot}></div>
      ))}
    </div>
  );
};
