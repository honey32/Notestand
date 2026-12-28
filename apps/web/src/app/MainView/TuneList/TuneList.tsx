import * as React from 'react';
import { useLayoutEffect, useRef } from 'react';
import { useTuneList } from '../../_stores';
import { LoadingSpinner } from '../../_common/LoadingSpinner/LoadingSpinner';
import { SignInButton } from '../../home';
import { AlbumIndicies } from './AlbumIndicies';
import { TuneListItem } from './TuneListItem';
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
    <div className={styles.root} data-album-tune-list="">
      <AlbumIndicies indices={indices} />
      <div className={styles.signInSlot}>
        <SignInButton />
      </div>
      {loading ? (
        <div className={styles.loading}>
          <LoadingSpinner />
        </div>
      ) : (
        <></>
      )}
      <div className={styles.list} data-album-container-tunes="">
        {Array.from(tunes).map(([index, sectionTunes]) => (
          <React.Fragment key={index}>
            <div
              className={styles.listSectionLabel}
              data-section-label=""
              data-anchor={index}
            >
              {index}
            </div>
            {sectionTunes.map((tune) => (
              <TuneListItem key={tune.id} tune={tune} />
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
