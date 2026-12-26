import * as React from 'react';
import { Link } from 'react-router';
import { useQueryParam } from '../../../scripts/state';
import styles from './TabBar.module.scss';

type Props = {
  albumName: string;
};

export const AlbumNameTab: React.FC<Props> = ({ albumName }) => {
  const [q, err] = useQueryParam();
  const active = !err && q.has('album') && !q.has('score');
  const albumId = q.get('album');
  const url = `/view?album=${albumId}`;

  return (
    <Link
      to={url}
      className={`${styles.tab_album_name} ${styles.tab}`}
      aria-current={active ? 'page' : undefined}
    >
      {albumName}
    </Link>
  );
};
