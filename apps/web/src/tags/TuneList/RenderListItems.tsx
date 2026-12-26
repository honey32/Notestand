import * as React from 'react';
import { IndexedTunes } from '../../scripts/search';
import { ItemTune } from './ItemTune';

export const RenderListItems: React.FC<{
  tunesIndexed: IndexedTunes;
  saveScroll;
}> = ({ tunesIndexed, saveScroll }) => {
  return (
    <div id="album_container_tunes">
      {Array.from(tunesIndexed).map(([index, tunes]) => (
        <React.Fragment key={index}>
          <div className="section_label" data-anchor={index}>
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
