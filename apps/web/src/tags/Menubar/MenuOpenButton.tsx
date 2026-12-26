import * as React from 'react';
import { Hanburger } from '../icon/Hanburger';
import styles from './MenuOpenButton.module.scss';

/** @public */
export const MenuOpenButton: React.FC<{ menuId: string }> = ({ menuId }) => {
  return (
    <button
      type="button"
      className={styles.menu_open_button}
      popoverTarget={menuId}
      popoverTargetAction="toggle"
    >
      <Hanburger />
    </button>
  );
};
