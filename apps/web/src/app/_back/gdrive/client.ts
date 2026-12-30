/// <reference types="gapi.client.drive-v3" />
/// <reference path="./google-identity.d.ts" />
/// <reference path="./gapi-client-gis.d.ts" />

/**
 * Google Identity Services による認証と、Drive API の呼び出し。
 * シングルトンの生成は `index.ts` が行う。
 */

import { wait } from '@repo/util/lazy';

import { account } from './account';
import { RequestHandler } from './requestHandler';
import {
  clearStoredSession,
  readStoredSession,
  TOKEN_EXPIRY_SKEW_MS,
  writeStoredSession,
} from './session';
import {
  type GDriveFile,
  OfflineException,
  type Request,
  type Response,
} from './types';

const DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive';

/**
 * Drive クライアント本体。
 * コンストラクタでスクリプト読み込みのコールバックを登録し、
 * 保存済みセッションがあれば表示名だけ先に戻す。
 */
export class GDriveClient {
  #initialized = false;
  #requestHandler = new RequestHandler(() => this.#ensureAccessToken());

  #gapiScriptLoaded = false;
  #gisScriptLoaded = false;
  #initStarted = false;
  #tokenClient: google.accounts.oauth2.TokenClient | null = null;
  #tokenExpiresAt = 0;
  #tokenRequestReject: ((reason?: unknown) => void) | null = null;

  /**
   * `window.checkAuth` / `window.checkGis` を登録し、
   * スクリプトが先に読み込まれていても初期化を取りこぼさない。
   */
  constructor() {
    window['checkAuth'] = () => {
      this.#gapiScriptLoaded = true;
      this.#tryInit();
    };
    window['checkGis'] = () => {
      this.#gisScriptLoaded = true;
      this.#tryInit();
    };
    // スクリプトの onload がモジュールより先でも、後から取りこぼさない。
    if (typeof gapi !== 'undefined') {
      this.#gapiScriptLoaded = true;
    }
    if (typeof google !== 'undefined' && google.accounts?.oauth2) {
      this.#gisScriptLoaded = true;
    }
    const stored = readStoredSession();
    if (stored?.displayName) {
      account.setName(stored.displayName);
    }
    this.#tryInit();
  }

  /**
   * gapi と GIS の両方が揃ったら、一度だけクライアント初期化を始める。
   */
  #tryInit() {
    if (!this.#gapiScriptLoaded) return;
    if (!this.#gisScriptLoaded) return;
    if (this.#initStarted) return;

    this.#initStarted = true;
    gapi.load('client', () => {
      void this.#initClients();
    });
  }

  /**
   * gapi.client と GIS の TokenClient を初期化し、保存済みセッションの復元を試す。
   */
  async #initClients() {
    const clientId = process.env.GD_CLIENT_ID;
    if (!clientId) {
      console.error('GD_CLIENT_ID is not set');
      return;
    }
    try {
      const apiKey = process.env.GD_API_KEY;
      if (!apiKey) {
        console.error('GD_API_KEY is not set');
        return;
      }
      await gapi.client.init({
        apiKey,
        discoveryDocs: [
          'https://www.googleapis.com/discovery/v1/apis/drive/v3/rest',
        ],
      });
      this.#tokenClient = google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: DRIVE_SCOPE,
        callback: () => {},
        error_callback: (error) => {
          const reject = this.#tokenRequestReject;
          this.#tokenRequestReject = null;
          reject?.(new Error(error.type || 'gis_error'));
        },
      });
      this.#tryRestoreSession();
    } catch (err) {
      console.error('Google API client init failed:', err);
    }
  }

  /**
   * GIS のアクセストークンはブラウザに残らない。リロード後は
   * sessionStorage に退避した期限内トークンだけを戻す。
   * ページロード時の requestAccessToken はポップアップになり、
   * ユーザー操作なしではブロックされる。
   */
  #tryRestoreSession() {
    const stored = readStoredSession();
    if (!stored) {
      this.#initialized = false;
      return;
    }
    gapi.client.setToken({ access_token: stored.access_token });
    this.#tokenExpiresAt = stored.expires_at;
    account.setName(stored.displayName);
    this.#initialized = true;
  }

  /**
   * 現在のアクセストークンと表示名を sessionStorage に書く。
   */
  #persistSession(displayName: string) {
    const token = gapi.client.getToken();
    if (!token?.access_token) return;
    writeStoredSession({
      access_token: token.access_token,
      expires_at: this.#tokenExpiresAt || Date.now() + 3600_000,
      displayName,
    });
  }

  /**
   * GIS にアクセストークンを要求する。
   * `prompt: 'select_account'` はサインイン時、`prompt: ''` は期限切れ時の再取得に使う。
   */
  #requestAccessToken(options: { prompt?: string } = {}): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!this.#tokenClient) {
        reject(new Error('Google Identity Services is not initialized'));
        return;
      }
      this.#tokenRequestReject = reject;
      this.#tokenClient.callback = (tokenResponse) => {
        this.#tokenRequestReject = null;
        if (tokenResponse.error) {
          const { error, error_description } = tokenResponse;
          reject(new Error(`${error}: ${error_description || ''}`));
          return;
        }
        if (!tokenResponse.access_token) {
          reject(
            new Error('Google Identity Services returned no access token')
          );
          return;
        }
        const expiresInSec = Number(tokenResponse.expires_in) || 3600;
        this.#tokenExpiresAt = Date.now() + expiresInSec * 1000;
        gapi.client.setToken({ access_token: tokenResponse.access_token });
        resolve();
      };
      this.#tokenClient.requestAccessToken(options);
    });
  }

  /**
   * API 層から呼ぶ。GIS はトークンを自動更新しないので、
   * 期限が近ければユーザー操作なしで再取得する。
   */
  async #ensureAccessToken(): Promise<void> {
    const token = gapi.client.getToken();
    if (
      token?.access_token &&
      this.#tokenExpiresAt > Date.now() + TOKEN_EXPIRY_SKEW_MS
    ) {
      return;
    }

    await this.#requestAccessToken({ prompt: '' });
    this.#persistSession(account.name);
  }

  /**
   * Drive の about.get から表示名を取る。
   */
  async #fetchUserDisplayName(): Promise<string> {
    const resp = await gapi.client.drive.about.get({
      fields: 'user(displayName)',
    });
    return resp.result.user?.displayName || '';
  }

  /**
   * アカウント選択のあとトークンを取り、表示名をストアと sessionStorage に残す。
   * @returns ログインしたユーザーの表示名
   */
  async signIn(): Promise<string> {
    await this.#requestAccessToken({ prompt: 'select_account' });
    const displayName = await this.#fetchUserDisplayName();
    account.setName(displayName);
    this.#persistSession(displayName);
    this.#initialized = true;
    return displayName;
  }

  /**
   * アクセストークンを破棄し、保存済みセッションと表示名を消す。
   */
  signOut() {
    const token = gapi.client.getToken();
    if (token?.access_token) {
      google.accounts.oauth2.revoke(token.access_token, () => {
        gapi.client.setToken(null);
      });
    } else {
      gapi.client.setToken(null);
    }
    clearStoredSession();
    this.#tokenExpiresAt = 0;
    account.setName('');
    this.#initialized = false;
  }

  /**
   * 初期化が終わるまで待つ。オフラインが続くときは `OfflineException` を投げる。
   */
  async #loadGdrive() {
    let offlineCnt = 0;
    while (!this.#initialized) {
      await wait(1000);
      offlineCnt = navigator.onLine ? 0 : offlineCnt + 1;
      if (offlineCnt > 5) {
        throw new OfflineException();
      }
    }
  }

  /**
   * Drive の files.list をページングして全件返す。
   * @param q Drive の検索クエリ
   * @param pageSize 1 ページあたりの件数
   */
  async listFiles(q: string, pageSize: number = 120) {
    await this.#loadGdrive();

    let pageToken = '';
    const files: GDriveFile[] = [];

    do {
      const response =
        await this.#requestHandler.addRequest<gapi.client.drive.FileList>(
          gapi.client.drive.files.list({
            pageSize,
            ...(pageToken ? { pageToken } : {}),
            q,
            fields: 'nextPageToken, files(id, name)',
          })
        );
      pageToken = response.result.nextPageToken ?? '';
      files.push(...(response.result.files as GDriveFile[]));
    } while (pageToken);

    return files;
  }

  /**
   * クエリに一致する最初の 1 件を返す。無ければ `null`。
   * @param q Drive の検索クエリ
   */
  async findOneFile(q: string) {
    const files = await this.listFiles(q, 1);
    if (files.length) {
      return files[0];
    }
    return null;
  }

  /**
   * ファイル ID から名前と ID を取る。
   * @param fileId Drive のファイル ID
   */
  async getFileItself(fileId: string): Promise<GDriveFile> {
    await this.#loadGdrive();
    const resp: Response<Partial<GDriveFile>> =
      await this.#requestHandler.addRequest(
        gapi.client.drive.files.get({ fileId })
      );
    return resp.result as GDriveFile;
  }

  /**
   * ファイル本文を取る。
   * @param id Drive のファイル ID
   * @param type `'typed-array'` ならバイト列、省略時は文字列
   */
  async getContent(id: string, type?: 'string'): Promise<string>;
  async getContent(id: string, type: 'typed-array'): Promise<Uint8Array>;
  async getContent(
    id: string,
    type: 'string' | 'typed-array' = 'string'
  ): Promise<string | Uint8Array> {
    await this.#loadGdrive();
    const resp: Response<string> =
      await this.#requestHandler.addRequest<string>(
        gapi.client.drive.files.get({
          alt: 'media',
          fileId: id,
        }) as unknown as Request<string>
      );
    const rawstring = resp.body;
    return type === 'string'
      ? rawstring
      : Uint8Array.from(rawstring.split('').map((e) => e.charCodeAt(0)));
  }
}
