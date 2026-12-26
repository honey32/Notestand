import { Album } from '../../scripts/album';
import { DAO } from '../../scripts/dao';
import { useCurrentAlbumId } from '../../scripts/state';
import { run } from '../../scripts/_util/lazy';
import { useEffect, useState } from 'react';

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
