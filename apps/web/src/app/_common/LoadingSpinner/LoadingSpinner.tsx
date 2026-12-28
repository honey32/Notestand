import * as React from 'react';
import styles from './LoadingSpinner.module.scss';

type Props = {
  contained?: boolean;
};

export const LoadingSpinner: React.FC<Props> = ({ contained = false }) => {
  return (
    <div className={styles.root} data-contained={contained ? '' : undefined}>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className={styles.dot}></div>
      ))}
    </div>
  );
};
