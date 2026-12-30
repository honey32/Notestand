/**
 * ログイン中の表示名。
 * React の外、たとえばセッション復元からも更新できるストア。
 */

class Account {
  #name = '';
  #listeners = new Set<() => void>();

  /**
   * 現在の表示名。未ログインなら空文字。
   */
  get name() {
    return this.#name;
  }

  /**
   * 表示名を更新し、購読者へ通知する。同じ値なら何もしない。
   * @param name 新しい表示名。サインアウト時は空文字
   */
  setName(name: string) {
    if (this.#name === name) return;
    this.#name = name;
    for (const listener of this.#listeners) {
      listener();
    }
  }

  /**
   * 表示名の変化を購読する。`useSyncExternalStore` の subscribe に渡す。
   * @param onStoreChange 変化時に呼ぶコールバック
   * @returns 購読を解除する関数
   */
  subscribe = (onStoreChange: () => void) => {
    this.#listeners.add(onStoreChange);
    return () => {
      this.#listeners.delete(onStoreChange);
    };
  };

  /**
   * `useSyncExternalStore` の getSnapshot。現在の表示名を返す。
   */
  getSnapshot = () => this.#name;
}

/**
 * アプリ全体で一つだけ持つアカウントストア。
 */
export const account = new Account();
