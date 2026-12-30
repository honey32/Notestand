/**
 * Google Drive / Identity と、アルバムの永続化。
 * `./gdrive` の読み込みで Drive 初期化が始まる。
 */

import './gdrive';

export { GDrive, useAccount } from './gdrive';
export type { GDriveFile } from './gdrive';
export { persistant } from './persistent';
