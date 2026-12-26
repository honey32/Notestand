import * as React from 'react';
import { useTuneList } from '../../../scripts/album_tunes';
import { useQueryParam } from '../../../scripts/state';
import { LoadingSpinner } from '../../_commons/LoadingSpinner/LoadingSpinner';
import { SignInButton } from '../../home/AccountInfo/SignInButton';
import { AlbumIndicies } from './AlbumIndicies';
import { RenderListItems } from './RenderListItems';
import { useTuneListScrollSave } from './useTuneListScrollSave';
import styles from './TuneList.module.scss';

/** @public */
export const TuneList: React.FC = () => {
  const [q] = useQueryParam();
  const { loading, tunes, indices } = useTuneList();
  const cancel = useTuneListScrollSave();

  return (
    <div
      className={styles.album_tune_list}
      data-album-tune-list=""
      hidden={q.has('score') || !q.has('album')}
    >
      <AlbumIndicies indices={indices} />
      <div className={styles.signin_slot}>
        <SignInButton />
      </div>
      {loading ? <LoadingSpinner /> : <></>}
      <RenderListItems tunesIndexed={tunes} saveScroll={cancel} />
    </div>
  );
};
