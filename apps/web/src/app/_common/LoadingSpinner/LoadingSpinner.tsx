import * as React from 'react';
import styles from './LoadingSpinner.module.scss';

type Props = {
  contained?: boolean;
};

/**
 * 読み込み中のスピナー。
 *
 * フリッカーを避けるため、マウントに短時間ですぐアンマウントされた場合には、視覚的には何も表示されない。
 */
export const LoadingSpinner: React.FC<Props> = ({ contained = false }) => {
  return (
    <div className={styles.root} data-contained={contained ? '' : undefined}>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className={styles.dot}></div>
      ))}
    </div>
  );
};
