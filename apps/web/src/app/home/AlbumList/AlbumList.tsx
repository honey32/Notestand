import { Album } from '../../_models';
import { useCurrentAlbumId } from '../../_stores';
import { DAO } from '../../_dao';
import { run } from '../../../_util/lazy';
import { useState, useEffect } from 'react';
import * as React from 'react';
import { Link } from 'react-router';
import styles from './AlbumList.module.scss';

export const AlbumList: React.FC = () => {
  const [recentAlbums, setRecentAlbums] = useState<Album[]>([]);
  const currentAlbumId = useCurrentAlbumId();

  useEffect(() => {
    run(async () => setRecentAlbums(await DAO.loadAlbumList()));
  }, [currentAlbumId]);

  return (
    <div className={styles.container_albums}>
      {recentAlbums.map((album) => [
        <Link
          to={`/view?album=${album.id}`}
          className={styles.album}
          key={album.id}
        >
          <div>{album.name}</div>
        </Link>,
      ])}
    </div>
  );
};
