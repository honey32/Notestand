/// <reference types="gapi.client" />
/// <reference path="./gapi-client-gis.d.ts" />

/**
 * Drive API リクエストのバッチ送信と、401 / 403 時の再試行。
 */

import { run, wait, waitLowPriority } from '@repo/util/lazy';

import type { Request, Response } from './types';

/**
 * 溜めたリクエストを一定間隔でまとめて送り、
 * 認可切れとレート制限のときはやり直す。
 */
export class RequestHandler {
  #requests: Array<Request<any> | undefined> = [];
  #refreshToken: () => Promise<void>;

  /**
   * @param refreshToken 401 のときにアクセストークンを取り直す処理
   */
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

  /**
   * 有効なリクエストだけを gapi のバッチに載せる。
   */
  #batch(requests: Array<Request<any> | undefined>): gapi.client.Batch<any> {
    const b = gapi.client.newBatch();
    for (let i = 0; i < requests.length; i++) {
      const request = requests[i];
      if (!request) continue;
      b.add(request);
    }
    return b;
  }

  /**
   * リクエストをバッチ待ち行列に積み、完了まで待つ。
   * 401 はトークン再取得のあと最大 3 回、403 は待ち時間を伸ばしながら最大 10 回やり直す。
   * @param r 送るリクエスト
   * @param retryTime これまでの再試行回数
   */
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
