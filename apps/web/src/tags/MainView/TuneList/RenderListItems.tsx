import * as React from 'react';
import { IndexedTunes } from '../../../scripts/search';
import { ItemTune } from './ItemTune';
import styles from './RenderListItems.module.scss';

type Props = {
  tunesIndexed: IndexedTunes;
  saveScroll: () => void;
};

export const RenderListItems: React.FC<Props> = ({
  tunesIndexed,
  saveScroll,
}) => {
  return (
    <div className={styles.album_container_tunes} data-album-container-tunes="">
      {Array.from(tunesIndexed).map(([index, tunes]) => (
        <React.Fragment key={index}>
          <div
            className={styles.section_label}
            data-section-label=""
            data-anchor={index}
          >
            {index}
          </div>
          {tunes.map((tune) => (
            <ItemTune key={tune.id} tune={tune} saveScroll={saveScroll} />
          ))}
        </React.Fragment>
      ))}
    </div>
  );
};
