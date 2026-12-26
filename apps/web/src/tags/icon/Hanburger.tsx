import * as React from 'react';
import styles from './Icon.module.scss';

/** @public */
export const Hanburger: React.FC = () => {
  return (
    <svg className={`${styles.icon} ${styles.hamburger}`} viewBox="0 0 100 100">
      <path d="M18 22 L82 22" />
      <path d="M18 50 L82 50" />
      <path d="M18 78 L82 78" />
    </svg>
  );
};
