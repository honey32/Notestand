import { useEffect, useState } from 'react';

import { run } from '@repo/util/lazy';

import { DAO } from '#app/_dao';
import { Album } from '#app/_models';
import { useCurrentAlbumId } from '#app/_stores';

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
