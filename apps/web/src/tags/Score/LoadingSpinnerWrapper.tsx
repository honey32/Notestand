import * as React from 'react';
import { LoadingSpinner } from '../commons/LoadingSpinner/LoadingSpinner';
import styles from './Score.module.scss';

export const LoadingSpinnerWrapper: React.FC<{ hidden: boolean }> = ({
  hidden,
}) => (
  <div className={styles.score_loading_spinner_wrapper} hidden={hidden}>
    <LoadingSpinner contained />
  </div>
);
