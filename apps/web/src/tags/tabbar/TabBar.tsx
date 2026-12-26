import * as React from 'react';
import { useId } from 'react';
import { useSetAtom } from 'jotai';
import { useOpenScores } from '../../scripts/scores';
import { useCurrentScoreId } from '../../scripts/state';
import { Tabs } from '../icon/Tabs';
import {
  MbTabList,
  tabListOpenAtom as mbTabListOpenAtom,
} from '../MbTabList/MbTabList';
import { MenuOpenButton } from '../Menubar/MenuOpenButton';
import { Menubar } from '../Menubar/Menubar';
import { AlbumNameTab } from './AlbumNameTab';
import { BackButton } from './BackButton';
import { TuneTab } from './TuneTab';

/** @public */
export const TabBar: React.FC<{ albumName: string }> = ({ albumName }) => {
  const setTabListOpen = useSetAtom(mbTabListOpenAtom);
  const scoresOpen = useOpenScores();
  const currentScoreId = useCurrentScoreId();
  const menuId = useId();
  function onTabListOpen(_e: React.MouseEvent<HTMLDivElement>) {
    // activateRipple(e.currentTarget, () => {
    setTabListOpen((v) => !v);
    // });
  }

  return (
    <div className="tabbar">
      <BackButton />
      <AlbumNameTab albumName={albumName} />
      <div className="tab_tune_container">
        {scoresOpen.map((tune) => {
          const viewed = tune.id === currentScoreId;
          return <TuneTab key={tune.id} tune={tune} viewed={viewed} />;
        })}
      </div>
      <div
        className="mob_tablist_open_button"
        onClick={onTabListOpen}
        hidden={!scoresOpen.length}
      >
        <Tabs />
      </div>
      <MbTabList scores={scoresOpen} />
      <MenuOpenButton menuId={menuId} />
      <Menubar menuId={menuId} />
    </div>
  );
};
