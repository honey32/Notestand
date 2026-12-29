# モノレポの packages 管理と分割

pnpm workspaces と Turborepo でパッケージを置く。ワークスペースの一覧は `pnpm-workspace.yaml`。`apps/*` はアプリ、`packages/*` は内部ライブラリ。

| パッケージ           | パス                | 役割                                            |
| -------------------- | ------------------- | ----------------------------------------------- |
| `notestand_monorepo` | ルート              | Turbo オーケストレーション、Prettier            |
| `@repo/web-app`      | `apps/web`          | Notestand Web アプリ（Vite + Firebase Hosting） |
| `@repo/util`         | `packages/util`     | アプリ非依存の汎用処理                          |
| `@repo/tsconfig`     | `packages/tsconfig` | 共有 TypeScript 設定                            |

`apps/web/src` のディレクトリ分割と import-lint のパッケージ境界は `docs/package-boundaries.md` が正。ここでの「パッケージ」は pnpm のワークスペースパッケージを指す。

## 分割の基準

アプリ固有の画面、ドメイン、起動、ルーティングは `apps/web` に置く。アプリ非依存で、ほかのワークスペースからも読める処理は `packages/` に出す。

`@repo/util` がその例。呼び出し側はパッケージ名で import する。

```ts
import { run } from '@repo/util/lazy';
```

依存は pnpm の workspace 記法で入れる。外部依存のバージョンは `pnpm-workspace.yaml` の `catalog` に書き、`package.json` では `catalog:` を使う。

```json
{
  "dependencies": {
    "@repo/util": "workspace:*",
    "react": "catalog:"
  }
}
```

新しい内部パッケージを足すときは `packages/<name>` に置き、`package.json` の `name` を `@repo/<name>` にする。`tsconfig.json` は `@repo/tsconfig` を `extends` する。ブラウザ向けは `@repo/tsconfig/react.json`、Node 向けは `@repo/tsconfig/node.json`。VS Code のマルチルートにもフォルダを足す。設定の正は `.vscode/Notestand_Web.code-workspace`。

## Just-in-Time Packages

内部パッケージの既定は [Just-in-Time Packages](https://turborepo.dev/docs/core-concepts/internal-packages#just-in-time-packages)。TypeScript のソースを `exports` から直接出し、利用側のバンドラがコンパイルする。`@repo/web-app` のバンドラは Vite。

`@repo/util` の `package.json` は次の形。

```json
{
  "name": "@repo/util",
  "exports": {
    "./*": "./src/*/index.ts"
  },
  "scripts": {
    "lint": "pnpm run lint:tsc",
    "lint:tsc": "tsc --noEmit"
  }
}
```

- `exports` は TypeScript の実ファイルを指す。呼び出し側は `index.ts` を省略できる
- `build` スクリプトは置かない。トランスパイル用のビルドツールも置かない
- 型チェックはパッケージ自身の `lint:tsc` で行う。パッケージをまたぐ TypeScript Project References は使わない。境界と実行順は Turborepo の `dependsOn: ["^lint:tsc"]` に任せる
- パッケージ内の絶対 import が必要なら、TypeScript の `compilerOptions.paths` ではなく Node.js の `imports`（subpath imports）を使う

この方針が使えるのは、利用側が Vite のように TypeScript を扱えるとき。Turborepo はそのパッケージの `build` をキャッシュできない。内部依存の型エラーは、利用側の型チェックにも出る。

Compiled Packages（`tsc` で `dist` を出す）や npm への Publishable Packages は、利用側が TypeScript を読めないとき、または公開するときに移る。
