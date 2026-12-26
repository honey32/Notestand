import * as React from 'react';
import { Selection } from './Selection';

/** @public */
export const LanguageSelect: React.FC = () => {
  return (
    <div id="language_wrapper">
      <div id="language">
        <Selection code="ja">日本語</Selection>
        <Selection code="en">English</Selection>
        <Selection code="zh-CN">简体中文</Selection>
      </div>
    </div>
  );
};
