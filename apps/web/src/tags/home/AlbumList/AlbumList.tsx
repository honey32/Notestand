import { Album } from '../../../scripts/album';
import { DAO } from '../../../scripts/dao';
import { useCurrentAlbumId } from '../../../scripts/state';
import { run } from '../../../scripts/_util/lazy';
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
