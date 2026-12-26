import * as React from 'react';
import { useId } from 'react';
import { useOpenScores } from '../../../scripts/scores';
import { useCurrentScoreId } from '../../../scripts/state';
import { Tabs } from '../../_icon/Tabs';
import { MbTabList } from './MbTabList/MbTabList';
import { MenuOpenButton } from './Menubar/MenuOpenButton';
import { Menubar } from './Menubar/Menubar';
import { AlbumNameTab } from './AlbumNameTab';
import { BackButton } from './BackButton';
import { TuneTab } from './TuneTab';
import styles from './TabBar.module.scss';

type Props = {
  albumName: string;
};

/** @public */
export const TabBar: React.FC<Props> = ({ albumName }) => {
  const scoresOpen = useOpenScores();
  const currentScoreId = useCurrentScoreId();
  const menuId = useId();
  const tabListId = useId();

  return (
    <div className={styles.tabbar}>
      <BackButton />
      <AlbumNameTab albumName={albumName} />
      <div className={styles.tab_tune_container}>
        {scoresOpen.map((tune) => {
          const viewed = tune.id === currentScoreId;
          return <TuneTab key={tune.id} tune={tune} viewed={viewed} />;
        })}
      </div>
      <button
        type="button"
        className={styles.mob_tablist_open_button}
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
