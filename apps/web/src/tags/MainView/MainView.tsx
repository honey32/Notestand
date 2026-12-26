import * as React from 'react';
import { TabBar } from '../tabbar/TabBar';
import { TuneList } from '../TuneList/TuneList';
import { Scores } from '../Score/Scores';
import { useSavedAlbumName } from './useSavedAlbumName';

/** @public */
export const MainView: React.FC = () => {
  const name = useSavedAlbumName();
  return (
    <div id="mainview">
      <TabBar albumName={name} />
      <div id="main_contents">
        <TuneList />
        <Scores />
      </div>
    </div>
  );
};
