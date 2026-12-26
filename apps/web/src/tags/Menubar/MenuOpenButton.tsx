import * as React from 'react';
import { Hanburger } from '../icon/Hanburger';

/** @public */
export const MenuOpenButton: React.FC<{ menuId: string }> = ({ menuId }) => {
  return (
    <button
      type="button"
      className="menu-open-button"
      popoverTarget={menuId}
      popoverTargetAction="toggle"
    >
      <Hanburger />
    </button>
  );
};
