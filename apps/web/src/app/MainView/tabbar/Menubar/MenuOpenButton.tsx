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
      className={styles.root}
      popoverTarget={menuId}
      popoverTargetAction="toggle"
    >
      <Hanburger />
    </button>
  );
};
