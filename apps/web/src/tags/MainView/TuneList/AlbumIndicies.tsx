import * as React from 'react';
import { activateRipple } from '../../_commons/ripple';
import styles from './AlbumIndicies.module.scss';

type Props = {
  indices: string[];
};

export const AlbumIndicies: React.FC<Props> = ({ indices }) => {
  return (
    <div className={styles.album_indices}>
      {indices.map((idx) => (
        <div
          className={styles.album_index_jump}
          key={idx}
          onClick={jumpToIndex(idx)}
        >
          {idx}
        </div>
      ))}
    </div>
  );
};

const jumpToIndex = (key: string) => (e: React.MouseEvent) => {
  const elem = e.target as HTMLElement;
  activateRipple(elem, () => {});
  const tunesContainer = elem
    .closest('[data-album-tune-list]')
    .querySelector('[data-album-container-tunes]');
  const target = tunesContainer.querySelector(
    `[data-section-label][data-anchor=${key}]`
  );

  target?.scrollIntoView({
    block: 'start',
    behavior: 'smooth',
  });
};
