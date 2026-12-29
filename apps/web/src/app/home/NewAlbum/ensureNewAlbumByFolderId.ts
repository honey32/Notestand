import { GDrive } from '#app/_back';

export async function ensureNewAlbumByFolderId(partURL: string) {
  if (!partURL) throw new Error('error');
  const result = /.*(?:[=/])(.+)$/.exec(partURL);
  const id = result ? result[1] : partURL;
  await GDrive.getFileItself(id);
  return id;
}
