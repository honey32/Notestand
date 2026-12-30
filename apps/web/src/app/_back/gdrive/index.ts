/**
 * Google Drive 連携の公開面。
 *
 * `GDrive` のシングルトンをここで生成し、アカウント状態を React から読む
 * `useAccount` を出す。`_back/index.ts` がこのモジュールを読み込むと、
 * Drive 初期化が始まる。
 */

import { useSyncExternalStore } from 'react';

import { account } from './account';
import { GDriveHandler } from './handler';

/**
 * Drive API と Google ログインを扱うシングルトン。
 * 生成時に GIS / gapi の読み込み待ちと、保存済みセッションの復元を始める。
 */
export const GDrive = new GDriveHandler();
export type { GDriveFile } from './types';

/**
 * ログイン中の表示名と、サインイン / サインアウト操作を返す。
 * 表示名の変化は `useSyncExternalStore` で購読する。
 */
export function useAccount() {
  const name = useSyncExternalStore(account.subscribe, account.getSnapshot);
  return {
    name,
    signIn: () => GDrive.signIn(),
    signOut: () => GDrive.signOut(),
  };
}
