import * as React from 'react';
import styles from './PopupMessage.module.scss';

type Props = {
  msg: string;
};

export const PopupMessage: React.FC<Props> = ({ msg }) => (
  <div className={styles.popup_message} hidden={!msg}>
    {msg}
  </div>
);
