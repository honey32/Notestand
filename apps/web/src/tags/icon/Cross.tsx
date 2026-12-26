import * as React from 'react';
import styles from './Icon.module.scss';

/** @public */
export const Cross: React.FC = () => {
  return (
    <svg className={`${styles.icon} ${styles.cross}`} viewBox="0 0 100 100">
      <path d="M20 20 80 80" />
      <path d="M20 80 80 20" />
    </svg>
  );
};
