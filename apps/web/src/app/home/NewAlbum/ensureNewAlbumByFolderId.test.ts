import { beforeEach, describe, expect, it, vi } from 'vitest';

import { GDrive } from '#app/_back';

import { ensureNewAlbumByFolderId } from './ensureNewAlbumByFolderId';

vi.mock('#app/_back', () => ({
  GDrive: {
    getFileItself: vi.fn(),
  },
}));

const getFileItself = vi.mocked(GDrive.getFileItself);

describe('ensureNewAlbumByFolderId', () => {
  beforeEach(() => {
    getFileItself.mockReset();
    getFileItself.mockResolvedValue({ id: 'folder-id', name: 'Album' });
  });

  it('rejects an empty string without calling Drive', async () => {
    await expect(ensureNewAlbumByFolderId('')).rejects.toThrow('error');
    expect(getFileItself).not.toHaveBeenCalled();
  });

  it('uses a bare id as-is', async () => {
    await expect(ensureNewAlbumByFolderId('folder-id')).resolves.toBe(
      'folder-id'
    );
    expect(getFileItself).toHaveBeenCalledWith('folder-id');
  });

  it('extracts the id from a URL query', async () => {
    await expect(
      ensureNewAlbumByFolderId('drive.google.com/open?id=folder-id')
    ).resolves.toBe('folder-id');
    expect(getFileItself).toHaveBeenCalledWith('folder-id');
  });

  it('extracts the id from a URL path', async () => {
    await expect(
      ensureNewAlbumByFolderId(
        'https://drive.google.com/drive/folders/folder-id'
      )
    ).resolves.toBe('folder-id');
    expect(getFileItself).toHaveBeenCalledWith('folder-id');
  });

  it('rejects when Drive cannot confirm the id', async () => {
    getFileItself.mockRejectedValue(new Error('not found'));
    await expect(ensureNewAlbumByFolderId('missing-id')).rejects.toThrow(
      'not found'
    );
    expect(getFileItself).toHaveBeenCalledWith('missing-id');
  });
});
