import * as React from 'react';
import { Link } from 'react-router';
import { useQueryParam } from '../../../scripts/state';
import { Arrow } from '../../_icon/Arrow';
import styles from './BackButton.module.scss';

export const BackButton: React.FC = () => {
  const [q, err] = useQueryParam();
  const shouldBackToHome = !!err || !q.has('score') || !q.has('album');
  const backUrl = shouldBackToHome ? '/' : `/view?album=${q.get('album')}`;

  return (
    <Link to={backUrl} className={`${styles.back_home} ${styles.tab}`}>
      <Arrow />
    </Link>
  );
};
