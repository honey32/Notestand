import * as React from 'react';
import { activateRipple } from '../commons/ripple';

export const AlbumIndicies: React.FC<{ indices: string[] }> = ({ indices }) => {
  return (
    <div id="album_indices">
      {indices.map((idx) => (
        <div className="album_index_jump" key={idx} onClick={jumpToIndex(idx)}>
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
    .closest('#album_tune_list')
    .querySelector('#album_container_tunes');
  const target = tunesContainer.querySelector(
    `.section_label[data-anchor=${key}]`
  );

  target?.scrollIntoView({
    block: 'start',
    behavior: 'smooth',
  });
};
