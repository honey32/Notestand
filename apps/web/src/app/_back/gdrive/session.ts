/**
 * GIS のアクセストークンを sessionStorage に退避する。
 * リロード後は、期限内のトークンだけを戻す。
 */

/**
 * 期限切れ判定に使う余裕。この時間より短い残りでは使わない。
 */
export const TOKEN_EXPIRY_SKEW_MS = 60_000;

const SESSION_STORAGE_KEY = 'notestand.gdrive.session';

/**
 * sessionStorage に書くセッション。
 */
interface StoredDriveSession {
  access_token: string;
  expires_at: number;
  displayName: string;
}

/**
 * 保存済みセッションを読む。無い、壊れている、期限が近いときは `null`。
 * 期限切れの値は storage から消す。
 */
export function readStoredSession(): StoredDriveSession | null {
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

/**
 * セッションを sessionStorage に書く。
 * @param session アクセストークン、期限、表示名
 */
export function writeStoredSession(session: StoredDriveSession) {
  sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
}

/**
 * 保存済みセッションを消す。サインアウト時に使う。
 */
export function clearStoredSession() {
  sessionStorage.removeItem(SESSION_STORAGE_KEY);
}
