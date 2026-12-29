import * as React from 'react';

import styles from './LoadingSpinner.module.scss';

/**
 * 読み込み中のスピナー。親の上下左右中央に表示する。
 *
 * フリッカーを避けるため、マウントに短時間ですぐアンマウントされた場合には、視覚的には何も表示されない。
 */
export const LoadingSpinner: React.FC = () => {
  return (
    <div className={styles.root}>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className={styles.dot}></div>
      ))}
    </div>
  );
};
