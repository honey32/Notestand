import { useCurrentAlbumId } from '../../scripts/state';
import { useEffect, useState } from 'react';
import { run } from '../../scripts/_util/lazy';
import { DAO } from '../../scripts/dao/dao';
import { Album } from '../../scripts/album';

export function useSavedAlbumName() {
  const currentAlbumId = useCurrentAlbumId();
  const [name, setName] = useState<string>('');
  useEffect(() => {
    run(async () => {
      const nameGot = await DAO.getEntityName(currentAlbumId);
      setName(nameGot);
      if (await DAO.albumExists({ id: currentAlbumId })) {
        await DAO.renameAlbum(currentAlbumId, nameGot);
      } else {
        await DAO.addAlbum(new Album(nameGot, currentAlbumId));
      }
    });
  }, [currentAlbumId]);
  return name;
}
