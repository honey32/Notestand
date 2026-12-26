import * as React from 'react';
import { Link } from 'react-router';
import { useCloseScore } from '../../../scripts/scores';
import { useCurrentAlbumId } from '../../../scripts/state';
import { Tune } from '../../../scripts/tune';
import { Cross } from '../../_icon/Cross';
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
      className={styles.tab}
      aria-current={viewed ? 'page' : undefined}
    >
      <div className={styles.tab_name}>{tune.name}</div>
      <div className={styles.tab_close} onClick={closeScore}>
        <Cross />
      </div>
    </Link>
  );
};
