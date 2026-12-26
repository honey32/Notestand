import * as React from 'react';
import { Tune } from '../../../../scripts/tune';
import { Tab } from './Tab';
import styles from './MbTabList.module.scss';

let tabListElement: HTMLDivElement | null = null;

/** @public */
export function hideMbTabListPopover() {
  if (tabListElement?.matches(':popover-open')) {
    tabListElement.hidePopover();
  }
}

type Props = {
  scores: Tune[];
  tabListId: string;
};

/** @public */
export const MbTabList: React.FC<Props> = ({ scores, tabListId }) => {
  return (
    <div
      id={tabListId}
      className={styles.mob_tab_list}
      popover="auto"
      ref={(el) => {
        tabListElement = el;
      }}
    >
      {scores.map((tune) => (
        <Tab key={tune.id} tune={tune} />
      ))}
    </div>
  );
};
