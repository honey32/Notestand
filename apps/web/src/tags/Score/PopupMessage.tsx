import * as React from 'react';
import styles from './Score.module.scss';

export const PopupMessage: React.FC<{ msg: string }> = ({ msg }) => (
  <div className={styles.popup_message} hidden={!msg}>
    {msg}
  </div>
);
