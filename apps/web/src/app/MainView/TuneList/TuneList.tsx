import * as React from 'react';
import { useLayoutEffect, useRef } from 'react';
import { useTuneList } from '../../_stores';
import { LoadingSpinner } from '../../_common/LoadingSpinner/LoadingSpinner';
import { SignInButton } from '../../home';
import { AlbumIndicies } from './AlbumIndicies';
import { RenderListItems } from './RenderListItems';
import styles from './TuneList.module.scss';

export const TuneList: React.FC = () => {
  const { loading, tunes, indices } = useTuneList();

  {
    const scrollTopRef = useRef(0);

    // Activity が visible -> hidden -> visible と変化したときに、
    // エフェクトが アンマウント -> 再マウントされるのを利用して、
    // スクロール位置を 保持 -> 再読み込み させる
    useLayoutEffect(() => {
      const el = document.scrollingElement ?? document.documentElement;
      el.scrollTop = scrollTopRef.current;
      return () => {
        scrollTopRef.current = el.scrollTop;
      };
    }, []);
  }

  return (
    <div className={styles.album_tune_list} data-album-tune-list="">
      <AlbumIndicies indices={indices} />
      <div className={styles.signin_slot}>
        <SignInButton />
      </div>
      {loading ? <LoadingSpinner /> : <></>}
      <RenderListItems tunesIndexed={tunes} />
    </div>
  );
};
