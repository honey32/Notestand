import * as React from 'react';
import { Link } from 'react-router';
import { useQueryParam } from '../../../../scripts/state';
import { useCloseScore } from '../../../../scripts/scores';
import { Tune } from '../../../../scripts/tune';
import { Cross } from '../../../_icon/Cross';
import styles from './MbTabList.module.scss';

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
    <Link className={styles.tab} key={tune.id} to={linkUrl}>
      <div className={styles.tab_name}>{tune.name}</div>
      <div className={styles.tab_close_button} onClick={closeScore}>
        <Cross />
      </div>
    </Link>
  );
};
