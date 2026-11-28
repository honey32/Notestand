# AGENTS.md

このリポジトリで作業するエージェント向けのメモ。

## 環境依存の書き方

### ビルド用スクリプト

リポジトリ直下の `apps/web/scripts/` は、Parcel ビルドやデプロイ前処理など **Node.js 上で動くビルド用スクリプト** を置く場所。アプリ本体の TypeScript は `apps/web/src/` 配下（`src/scripts/` を含む）であり、混同しないこと。

#### Node.js のバージョン

`package.json` の `devEngines` に従う。Node は `devEngines.runtime`（現在 **^24.13.0**）、pnpm は `devEngines.packageManager`（現在 **10.34.1**）。要件を満たさない場合は `onFail: "download"` により自動取得する。

このバージョンでは TypeScript をトランスパイルせずそのまま実行できる。

- [Running TypeScript Natively](https://nodejs.org/learn/typescript/run-natively) より、**v22.18.0 以降**かつ erasable な構文のみの場合、`node` に追加フラグは不要
- **`--experimental-strip-types` は付けない**（旧バージョン向けのフラグ。本環境では不要）

`apps/web/package.json` からの呼び出し例:

```json
"clean": "node scripts/clean.mts",
"copy:cmaps": "node scripts/copy-cmaps.mts"
```

#### ファイル形式と制約

- 拡張子は **`.mts`**（ESM + TypeScript）
- `apps/web/scripts/package.json` に `"type": "module"` を置き、ESM として扱う
- Node の type stripping で消せる構文だけを使う（型注釈、`import type` など）。`enum` やランタイムを伴う `namespace` など、変換が必要な構文は使わない
- **実行時の型チェックは行われない**。型は別途 `pnpm run lint:tsc`（ルートまたは `apps/web` で `tsc -b --noEmit`）で確認する

新しいビルド用スクリプトを追加するときは、`.mts` で `apps/web/scripts/` に置き、上記の実行・型チェックの流れに合わせること。

## モノレポ

[Turborepo](https://turborepo.dev/) + pnpm workspaces。

| パッケージ           | パス       | 役割                                              |
| -------------------- | ---------- | ------------------------------------------------- |
| `notestand_monorepo` | ルート     | Turbo オーケストレーション、Prettier              |
| `@repo/web-app`      | `apps/web` | Notestand Web アプリ（Parcel + Firebase Hosting） |

ルートから `pnpm run dev` / `pnpm run build` / `pnpm run deploy` を実行する。個別に走らせる場合は `pnpm --filter @repo/web-app dev`。

### 環境変数（Google Drive API）

`@repo/web-app` の GAPI 連携で `GD_API_KEY` と `GD_CLIENT_ID` を使う。Parcel が `process.env.*` に差し込む。

| 変数           | 用途                  |
| -------------- | --------------------- |
| `GD_API_KEY`   | Google API キー       |
| `GD_CLIENT_ID` | OAuth クライアント ID |

`.env` / `.env.development` / `.env.production` に書く（gitignore 済み）。開発と本番で `GD_CLIENT_ID` を分ける。

[Turborepo の env 設定](https://turborepo.dev/docs/crafting-your-repository/using-environment-variables) により、`turbo.json` の `build` / `dev` / `deploy` タスクはこれらを `env` に登録済み。値が変わるとビルドキャッシュは無効になる。`.env*` ファイル自体も `globalDependencies` で監視している。
