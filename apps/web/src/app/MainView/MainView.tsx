import * as React from 'react';
import { Activity } from 'react';
import { useQueryParam } from '../_stores';
import { TabBar } from './tabbar';
import { TuneList } from './TuneList';
import { Scores } from './Score';
import { useSavedAlbumName } from './useSavedAlbumName';
import styles from './MainView.module.scss';

export const MainView: React.FC = () => {
  const name = useSavedAlbumName();
  const [q] = useQueryParam();
  const tuneListShown = q.has('album') && !q.has('score');

  return (
    <div className={styles.mainview}>
      <TabBar albumName={name} />
      <div className={styles.main_contents}>
        <Activity mode={tuneListShown ? 'visible' : 'hidden'}>
          <TuneList />
        </Activity>
        <Scores />
      </div>
    </div>
  );
};
