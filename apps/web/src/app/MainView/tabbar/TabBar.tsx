import * as React from 'react';
import { useId } from 'react';

import { Tabs } from '#app/_icon';
import { useCurrentScoreId, useOpenScores } from '#app/_stores';
import { MbTabList } from '#app/MainView/tabbar/MbTabList';
import { Menubar, MenuOpenButton } from '#app/MainView/tabbar/Menubar';

import { AlbumNameTab } from './AlbumNameTab';
import { BackButton } from './BackButton';
import { TuneTab } from './TuneTab';

import styles from './TabBar.module.scss';

type Props = {
  albumName: string;
};

export const TabBar: React.FC<Props> = ({ albumName }) => {
  const scoresOpen = useOpenScores();
  const currentScoreId = useCurrentScoreId();
  const menuId = useId();
  const tabListId = useId();

  return (
    <div className={styles.root}>
      <BackButton />
      <AlbumNameTab albumName={albumName} />
      <div className={styles.tunes}>
        {scoresOpen.map((tune) => {
          const viewed = tune.id === currentScoreId;
          return <TuneTab key={tune.id} tune={tune} viewed={viewed} />;
        })}
      </div>
      <button
        type="button"
        className={styles.openList}
        popoverTarget={tabListId}
        popoverTargetAction="toggle"
        hidden={!scoresOpen.length}
      >
        <Tabs />
      </button>
      <MbTabList scores={scoresOpen} tabListId={tabListId} />
      <MenuOpenButton menuId={menuId} />
      <Menubar menuId={menuId} />
    </div>
  );
};
