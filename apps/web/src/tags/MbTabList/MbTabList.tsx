import * as React from 'react';
import { Tune } from '../../scripts/tune';
import { useGlobalEventListener } from '../utils';
import { atom, useAtom } from 'jotai';
import { Tab } from './Tab';

/** @public */
export const tabListOpenAtom = atom(false);

/** @public */
export const MbTabList: React.FC<{ scores: Tune[] }> = ({ scores }) => {
  const [isTabListOpen, setTabListOpen] = useAtom(tabListOpenAtom);
  useGlobalEventListener(
    () => document,
    'click',
    (e) => {
      const elem = e.target as HTMLElement;
      if (!elem.closest('.mob_tab_list, .mob_tablist_open_button')) {
        setTabListOpen(false);
      }
    },
    false
  );

  return (
    <div className="mob_tab_list" hidden={!isTabListOpen}>
      {scores.map((tune) => (
        <Tab key={tune.id} tune={tune} />
      ))}
    </div>
  );
};
