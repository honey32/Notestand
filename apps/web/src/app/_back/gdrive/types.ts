/// <reference types="gapi.client.drive-v3" />

/**
 * Drive 連携で使う型と例外。
 */

/**
 * Drive 上のファイル。一覧とメタデータ取得で使う。
 */
export interface GDriveFile {
  name: string;
  id: string;
}

/**
 * gapi.client のリクエスト。
 */
export type Request<T> = gapi.client.Request<T>;

/**
 * gapi.client のレスポンス。
 */
export type Response<T> = gapi.client.Response<T>;

/**
 * Drive 初期化待ちのあいだ、オフラインが続いたときに投げる。
 */
export class OfflineException {}

/**
 * 呼び出し側へ渡すために、元の例外を包む。
 */
export class WrappedException {
  constructor(public wrapped: any) {}
}
