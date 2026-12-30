/// <reference types="gapi.client.drive-v3" />
/// <reference path="./google-identity.d.ts" />
/// <reference path="./gapi-client-gis.d.ts" />

import { useSyncExternalStore } from 'react';

import { run, wait, waitLowPriority } from '@repo/util/lazy';

export interface GDriveFile {
  name: string;
  id: string;
}
export type Request<T> = gapi.client.Request<T>;
export type Response<T> = gapi.client.Response<T>;

export class OfflineException {}
export class WrappedException {
  constructor(public wrapped: any) {}
}

const DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive';
const SESSION_STORAGE_KEY = 'notestand.gdrive.session';
const TOKEN_EXPIRY_SKEW_MS = 60_000;

interface StoredDriveSession {
  access_token: string;
  expires_at: number;
  displayName: string;
}

function readStoredSession(): StoredDriveSession | null {
  try {
    const raw = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredDriveSession;
    if (!parsed.access_token || !parsed.expires_at) return null;
    if (parsed.expires_at <= Date.now() + TOKEN_EXPIRY_SKEW_MS) {
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeStoredSession(session: StoredDriveSession) {
  sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
}

function clearStoredSession() {
  sessionStorage.removeItem(SESSION_STORAGE_KEY);
}

class Account {
  #name = '';
  #listeners = new Set<() => void>();

  get name() {
    return this.#name;
  }

  setName(name: string) {
    if (this.#name === name) return;
    this.#name = name;
    for (const listener of this.#listeners) {
      listener();
    }
  }

  subscribe = (onStoreChange: () => void) => {
    this.#listeners.add(onStoreChange);
    return () => {
      this.#listeners.delete(onStoreChange);
    };
  };

  getSnapshot = () => this.#name;
}

const account = new Account();

export function useAccount() {
  const name = useSyncExternalStore(account.subscribe, account.getSnapshot);
  return {
    name,
    signIn: () => GDrive.signIn(),
    signOut: () => GDrive.signOut(),
  };
}

//#region GDriveHandler
class GDriveHandler {
  #initialized = false;
  #requestHandler = new RequestHandler(() => this.#ensureAccessToken());

  #gapiScriptLoaded = false;
  #gisScriptLoaded = false;
  #initStarted = false;
  #tokenClient: google.accounts.oauth2.TokenClient | null = null;
  #tokenExpiresAt = 0;
  #tokenRequestReject: ((reason?: unknown) => void) | null = null;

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

  #tryInit() {
    if (!this.#gapiScriptLoaded) return;
    if (!this.#gisScriptLoaded) return;
    if (this.#initStarted) return;

    this.#initStarted = true;
    gapi.load('client', () => {
      void this.#initClients();
    });
  }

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

  #persistSession(displayName: string) {
    const token = gapi.client.getToken();
    if (!token?.access_token) return;
    writeStoredSession({
      access_token: token.access_token,
      expires_at: this.#tokenExpiresAt || Date.now() + 3600_000,
      displayName,
    });
  }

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

  /** Used by API layer when access token expired (GIS does not auto-refresh). */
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

  async #fetchUserDisplayName(): Promise<string> {
    const resp = await gapi.client.drive.about.get({
      fields: 'user(displayName)',
    });
    return resp.result.user?.displayName || '';
  }

  async signIn(): Promise<string> {
    await this.#requestAccessToken({ prompt: 'select_account' });
    const displayName = await this.#fetchUserDisplayName();
    account.setName(displayName);
    this.#persistSession(displayName);
    this.#initialized = true;
    return displayName;
  }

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

  async findOneFile(q: string) {
    const files = await this.listFiles(q, 1);
    if (files.length) {
      return files[0];
    }
    return null;
  }

  async getFileItself(fileId: string): Promise<GDriveFile> {
    await this.#loadGdrive();
    const resp: Response<Partial<GDriveFile>> =
      await this.#requestHandler.addRequest(
        gapi.client.drive.files.get({ fileId })
      );
    return resp.result as GDriveFile;
  }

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

//#region RequestHandler
class RequestHandler {
  #requests: Array<Request<any> | undefined> = [];
  #refreshToken: () => Promise<void>;

  constructor(refreshToken: () => Promise<void>) {
    this.#refreshToken = refreshToken;
    run(async () => {
      while (true) {
        await waitLowPriority(1000);
        if (this.#requests.length) {
          this.#batch(this.#requests).execute(() => {});
          this.#requests.fill(undefined, 0, this.#requests.length);
          this.#requests.length = 0;
        }
      }
    });
  }

  #batch(requests: Array<Request<any> | undefined>): gapi.client.Batch<any> {
    const b = gapi.client.newBatch();
    for (let i = 0; i < requests.length; i++) {
      const request = requests[i];
      if (!request) continue;
      b.add(request);
    }
    return b;
  }

  async addRequest<A>(
    r: Request<A>,
    retryTime: number = 0
  ): Promise<Response<A>> {
    if (retryTime > 10) {
      throw 'Retry Limit Exceeded';
    }
    this.#requests.push(r);
    const res = await r;

    if (res.status === 401 && retryTime < 3) {
      gapi.client.setToken(null);
      try {
        await this.#refreshToken();
        return this.addRequest(r, retryTime + 1);
      } catch {
        throw 'Authorization required';
      }
    }

    if (res.status === 403) {
      console.log(
        `403: User Rate Limit Exceeded. wait ${1000 * 2 ** retryTime}ms`
      );
      await wait(1000 * 2 ** retryTime);
      return this.addRequest(r, retryTime + 1);
    }

    return res;
  }
}

export const GDrive: GDriveHandler = new GDriveHandler();
