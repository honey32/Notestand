import * as React from 'react';
import { TabBar } from '../tabbar/TabBar';
import { TuneList } from '../TuneList/TuneList';
import { Scores } from '../Score/Scores';
import { useSavedAlbumName } from './useSavedAlbumName';
import styles from './MainView.module.scss';

/** @public */
export const MainView: React.FC = () => {
  const name = useSavedAlbumName();
  return (
    <div className={styles.mainview}>
      <TabBar albumName={name} />
      <div className={styles.main_contents}>
        <TuneList />
        <Scores />
      </div>
    </div>
  );
};
