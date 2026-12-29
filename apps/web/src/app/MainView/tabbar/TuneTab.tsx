import * as React from 'react';
import { Link } from 'react-router';

import { Cross } from '#app/_icon';
import { Tune } from '#app/_models';
import { useCloseScore, useCurrentAlbumId } from '#app/_stores';

import styles from './TuneTab.module.scss';

type Props = {
  tune: Tune;
  viewed: boolean;
};

export const TuneTab: React.FC<Props> = ({ tune, viewed }) => {
  const album = useCurrentAlbumId();
  const _closeScore = useCloseScore();
  const closeScore = (e: React.MouseEvent) => {
    _closeScore(tune.id);
    e.stopPropagation();
    e.preventDefault();
  };
  const url = `/view?score=${tune.id}&album=${album}`;
  return (
    <Link
      to={url}
      className={styles.root}
      aria-current={viewed ? 'page' : undefined}
    >
      <div className={styles.name}>{tune.name}</div>
      <div className={styles.close} onClick={closeScore}>
        <Cross />
      </div>
    </Link>
  );
};
