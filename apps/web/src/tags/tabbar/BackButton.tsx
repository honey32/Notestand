import * as React from 'react';
import { Link } from 'react-router';
import { useQueryParam } from '../../scripts/state';
import { Arrow } from '../icon/Arrow';

export const BackButton: React.FC = () => {
  const [q, err] = useQueryParam();
  const shouldBackToHome = !!err || !q.has('score') || !q.has('album');
  const backUrl = shouldBackToHome ? '/' : `/view?album=${q.get('album')}`;

  return (
    <Link to={backUrl} className="back_home tab">
      <Arrow />
    </Link>
  );
};
