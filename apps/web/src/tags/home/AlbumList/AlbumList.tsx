import { Album } from '../../../scripts/album';
import { useState, useEffect } from 'react';
import { DAO } from '../../../scripts/dao/dao';
import { run } from '../../../scripts/_util/lazy';
import * as React from 'react';
import { useCurrentAlbumId } from '../../../scripts/state';
import { Link } from 'react-router';
import styles from './AlbumList.module.scss';

/** @public */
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
