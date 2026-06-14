# AGENTS.md

このリポジトリで作業するエージェント向けのメモ。

## 環境依存の書き方

### ビルド用スクリプト

リポジトリ直下の `scripts/` は、Parcel ビルドやデプロイ前処理など **Node.js 上で動くビルド用スクリプト** を置く場所。アプリ本体の TypeScript は `src/` 配下（`src/scripts/` を含む）であり、混同しないこと。

#### Node.js のバージョン

`package.json` の `devEngines.runtime` に従う（現在 Node **^24.13.0**）。pnpm が要件を満たさない場合は `onFail: "download"` により自動取得する。

このバージョンでは TypeScript をトランスパイルせずそのまま実行できる。

- [Running TypeScript Natively](https://nodejs.org/learn/typescript/run-natively) より、**v22.18.0 以降**かつ erasable な構文のみの場合、`node` に追加フラグは不要
- **`--experimental-strip-types` は付けない**（旧バージョン向けのフラグ。本環境では不要）

`package.json` からの呼び出し例:

```json
"clean": "node scripts/clean.mts",
"copy:cmaps": "node scripts/copy-cmaps.mts"
```

#### ファイル形式と制約

- 拡張子は **`.mts`**（ESM + TypeScript）
- `scripts/package.json` に `"type": "module"` を置き、ESM として扱う
- Node の type stripping で消せる構文だけを使う（型注釈、`import type` など）。`enum` やランタイムを伴う `namespace` など、変換が必要な構文は使わない
- **実行時の型チェックは行われない**。型は別途 `pnpm run lint:tsc`（`tsc -b --noEmit`）で確認する

新しいビルド用スクリプトを追加するときは、`.mts` で `scripts/` に置き、上記の実行・型チェックの流れに合わせること。
