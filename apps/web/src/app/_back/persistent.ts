/**
 * IndexedDB 上のアルバム一覧。Drive 上の実体とは別に、端末内の控えを持つ。
 */

import { Dexie } from 'dexie';

import { Album } from '#app/_models';

class MyDB extends Dexie {
  albums: any; // Dexie.Table<{ id: string; name: string }, string>
  constructor() {
    super('Notestand');
    this.version(1).stores({
      albums: 'id, name',
    });
  }
}

const db = new MyDB();

/**
 * アルバムの有無確認、追加、改名、一覧、削除。
 */
export namespace persistant {
  export async function albumExists(album: Album): Promise<boolean> {
    try {
      const data = await db.albums.get(album.id);
      return !!data;
    } catch {
      return false;
    }
  }

  export async function addAlbum(album: Album): Promise<void> {
    const { id, name } = album;
    db.albums.put({ id, name });
  }

  export async function renameAlbum(id: string, name: string): Promise<void> {
    db.albums.update(id, { name });
  }

  export function loadAlbumList(): Promise<Album[]> {
    return db.albums.toArray((vales) => vales.map(Album.deserialize));
  }

  export async function deleteAlbum(a: Album): Promise<void> {
    db.albums.delete(a.id);
  }
}
