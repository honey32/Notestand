import * as React from 'react';
import { Link } from 'react-router';

import { Arrow } from '#app/_icon';
import { useQueryParam } from '#app/_stores';

import styles from './BackButton.module.scss';

export const BackButton: React.FC = () => {
  const [q, err] = useQueryParam();
  const shouldBackToHome = !!err || !q.has('score') || !q.has('album');
  const backUrl = shouldBackToHome ? '/' : `/view?album=${q.get('album')}`;

  return (
    <Link to={backUrl} className={`${styles.root} ${styles.icon}`}>
      <Arrow />
    </Link>
  );
};
