import { atom, useAtom } from 'jotai';
import { useEffect, useRef, useState } from 'react';

import { run } from '@repo/util/lazy';

import { DAO } from '#app/_dao';

import { getAlbumKanjiHint, IndexedTunes } from './search';
import { useCurrentAlbumId } from './state';

export const albumTuneListAtom = atom<IndexedTunes>(IndexedTunes.Nullish());

export function useTuneList() {
  const currentAlbumId = useCurrentAlbumId();
  const [tunes, setTunes] = useAtom(albumTuneListAtom);
  const [loading, setLoading] = useState(true);
  const loadedAlbumId = useRef<string | undefined>(undefined);
  useEffect(() => {
    if (!currentAlbumId) {
      loadedAlbumId.current = undefined;
      setTunes(IndexedTunes.Nullish());
      return;
    }
    // Activity の再表示で effect が張り直されても、同じアルバムなら再取得しない
    if (loadedAlbumId.current === currentAlbumId) {
      return;
    }
    run(async () => {
      setLoading(true);
      const kanjiHint = getAlbumKanjiHint(currentAlbumId);
      const tunes = DAO.lookupTunesInAlbum(currentAlbumId);
      const indexed = (await kanjiHint).indexTunes(await tunes);
      loadedAlbumId.current = currentAlbumId;
      setLoading(false);
      setTunes(indexed);
    });
  }, [currentAlbumId, setTunes]);
  return { loading, tunes, indices: tunes.indices };
}
