import * as React from 'react';
import { Selection } from './Selection';
import styles from './LanguageSelect.module.scss';

/** @public */
export const LanguageSelect: React.FC = () => {
  return (
    <div className={styles.language_wrapper}>
      <div className={styles.language}>
        <Selection code="ja">日本語</Selection>
        <Selection code="en">English</Selection>
        <Selection code="zh-CN">简体中文</Selection>
      </div>
    </div>
  );
};
