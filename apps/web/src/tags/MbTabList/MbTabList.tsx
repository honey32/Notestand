import * as React from 'react';
import { Tune } from '../../scripts/tune';
import { useGlobalEventListener } from '../utils';
import { atom, useAtom } from 'jotai';
import { Tab } from './Tab';
import styles from './MbTabList.module.scss';

/** @public */
export const tabListOpenAtom = atom(false);

type Props = {
  scores: Tune[];
};

/** @public */
export const MbTabList: React.FC<Props> = ({ scores }) => {
  const [isTabListOpen, setTabListOpen] = useAtom(tabListOpenAtom);
  useGlobalEventListener(
    () => document,
    'click',
    (e) => {
      const elem = e.target as HTMLElement;
      if (
        !elem.closest('[data-mob-tab-list], [data-mob-tablist-open-button]')
      ) {
        setTabListOpen(false);
      }
    },
    false
  );

  return (
    <div
      className={styles.mob_tab_list}
      data-mob-tab-list=""
      hidden={!isTabListOpen}
    >
      {scores.map((tune) => (
        <Tab key={tune.id} tune={tune} />
      ))}
    </div>
  );
};
