import * as React from 'react';
import { TabBar } from './tabbar';
import { TuneList } from './TuneList';
import { Scores } from './Score';
import { useSavedAlbumName } from './useSavedAlbumName';
import styles from './MainView.module.scss';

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
