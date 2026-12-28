import * as React from 'react';
import { Link } from 'react-router';
import { Tune } from '../../../_models';
import { useCloseScore, useQueryParam } from '../../../_stores';
import { Cross } from '../../../_icon';
import styles from './Tab.module.scss';

type Props = {
  tune: Tune;
};

export const Tab: React.FC<Props> = ({ tune }) => {
  const [q] = useQueryParam();
  const _closeScore = useCloseScore();
  const closeScore = (e: React.MouseEvent) => {
    _closeScore(tune.id);
    e.stopPropagation();
    e.preventDefault();
  };
  const linkUrl =
    `/view?score=${tune.id}` +
    (q.has('album') ? `&album=${q.get('album')}` : '');
  return (
    <Link className={styles.root} key={tune.id} to={linkUrl}>
      <div className={styles.name}>{tune.name}</div>
      <div className={styles.close} onClick={closeScore}>
        <Cross />
      </div>
    </Link>
  );
};
