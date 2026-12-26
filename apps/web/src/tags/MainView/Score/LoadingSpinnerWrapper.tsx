import * as React from 'react';
import { LoadingSpinner } from '../../_commons/LoadingSpinner/LoadingSpinner';
import styles from './Score.module.scss';

type Props = {
  hidden: boolean;
};

export const LoadingSpinnerWrapper: React.FC<Props> = ({ hidden }) => (
  <div className={styles.score_loading_spinner_wrapper} hidden={hidden}>
    <LoadingSpinner contained />
  </div>
);
