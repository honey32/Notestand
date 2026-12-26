import * as React from 'react';
import styles from './LoadingSpinner.module.scss';

type Props = {
  contained?: boolean;
};

/** @public */
export const LoadingSpinner: React.FC<Props> = ({ contained = false }) => {
  const className = contained
    ? `${styles.loading_spinner} ${styles.contained}`
    : styles.loading_spinner;
  return (
    <div className={className}>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className={styles.loading_spinner_dot}></div>
      ))}
    </div>
  );
};
