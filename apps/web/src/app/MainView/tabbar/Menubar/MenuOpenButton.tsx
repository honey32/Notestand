import * as React from 'react';
import { Hanburger } from '../../../_icon';
import styles from './MenuOpenButton.module.scss';

type Props = {
  menuId: string;
};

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
