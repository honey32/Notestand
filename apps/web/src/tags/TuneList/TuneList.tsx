import * as React from 'react';
import { useTuneList } from '../../scripts/album_tunes';
import { useQueryParam } from '../../scripts/state';
import { LoadingSpinner } from '../commons/LoadingSpinner/LoadingSpinner';
import { SignInButton } from '../home/AccountInfo/SignInButton';
import { AlbumIndicies } from './AlbumIndicies';
import { RenderListItems } from './RenderListItems';
import { useTuneListScrollSave } from './useTuneListScrollSave';

/** @public */
export const TuneList: React.FC = () => {
  const [q] = useQueryParam();
  const { loading, tunes, indices } = useTuneList();
  const cancel = useTuneListScrollSave();

  return (
    <div id="album_tune_list" hidden={q.has('score') || !q.has('album')}>
      <AlbumIndicies indices={indices} />
      <SignInButton />
      {loading ? <LoadingSpinner /> : <></>}
      <RenderListItems tunesIndexed={tunes} saveScroll={cancel} />
    </div>
  );
};
