import * as React from 'react';
import { Activity } from 'react';

import { useQueryParam } from '#app/_stores';
import { Scores } from '#app/MainView/Score';
import { TabBar } from '#app/MainView/tabbar';
import { TuneList } from '#app/MainView/TuneList';

import { useSavedAlbumName } from './useSavedAlbumName';

import styles from './MainView.module.scss';

export const MainView: React.FC = () => {
  const name = useSavedAlbumName();
  const [q] = useQueryParam();
  const tuneListShown = q.has('album') && !q.has('score');

  return (
    <div className={styles.root}>
      <TabBar albumName={name} />
      <div className={styles.contents}>
        <Activity mode={tuneListShown ? 'visible' : 'hidden'}>
          <TuneList />
        </Activity>
        <Scores />
      </div>
    </div>
  );
};
