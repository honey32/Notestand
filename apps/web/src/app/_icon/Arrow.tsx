import * as React from 'react';

import styles from './Arrow.module.scss';

export const Arrow: React.FC = () => {
  return (
    <svg className={styles.root} viewBox="0 0 100 100">
      <path d="M50 20 L20 50 L50 80" />
      <path d="M20 50 L80 50" />
    </svg>
  );
};
