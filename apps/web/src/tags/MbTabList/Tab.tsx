import * as React from 'react';
import { Link } from 'react-router';
import { useQueryParam } from '../../scripts/state';
import { useCloseScore } from '../../scripts/scores';
import { Tune } from '../../scripts/tune';
import { Cross } from '../icon/Cross';

export const Tab: React.FC<{ tune: Tune }> = ({ tune }) => {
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
    <Link className="tab" key={tune.id} to={linkUrl}>
      <div className="tab_name">{tune.name}</div>
      <div className="tab_close_button" onClick={closeScore}>
        <Cross />
      </div>
    </Link>
  );
};
