import * as React from 'react';
import { Hanburger } from '../../../_icon/Hanburger';
import styles from './MenuOpenButton.module.scss';

type Props = {
  menuId: string;
};

/** @public */
export const MenuOpenButton: React.FC<Props> = ({ menuId }) => {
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
