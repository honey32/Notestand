# パッケージ境界とディレクトリ

`apps/web/src` のディレクトリ分割、import-lint のパッケージ境界、バレルの置き方を定める。設定の正は `apps/web/.importlintrc.jsonc`。

## tags 以下のディレクトリ構造

`apps/web/src/tags/` は画面の入れ子に合わせる。一つのコンポーネントは一つのコロケーション用ディレクトリに置き、そのディレクトリがパッケージになる。

```
tags/
  App/                 ルーティングとアプリ全体
  home/                ホーム画面
    Home/
    AlbumList/
    AccountInfo/
    LanguageSelect/
    NewAlbum/
    NendAd.tsx
    index.ts
  MainView/            閲覧画面
    tabbar/
      MbTabList/
      Menubar/
      index.ts
    TuneList/
    Score/
      pdf/
        Document/
        PdfView/
        index.ts
      index.ts
    index.ts
  _commons/            非パッケージ。tags 内の共通部品
    LoadingSpinner/
  _icon/               非パッケージ。アイコン
  utils.ts
  index.ts
```

`home` と `MainView` は画面単位のパッケージ。その下のディレクトリは、その画面を構成する部品のパッケージ。さらに内側の `MbTabList` / `Menubar` / `pdf` / `Document` / `PdfView` も、親の構成要素としてパッケージにする。

`_commons` と `_icon` は `_` 接頭辞によりパッケージ境界の対象外。中のファイルは親パッケージ `tags` に属する。`_commons/LoadingSpinner/` も `_commons` 配下なのでパッケージにしない。

`apps/web/src/scripts/` は、あとで解体するまでの移行措置として、名指しでパッケージ境界から外す。直下のファイルは親パッケージ `src` に属する。`dao/` と `back/` はパッケージのまま。`_util/` は `_` 接頭辞により非パッケージで、同じく `src` に属する。

## import-lint のパッケージ境界

`package-access` は `defaultImportability: "package"`。無印の `export` は、そのファイルが属するパッケージの内側からだけ import できる。

`packageDirectory` は次のとおり。

```jsonc
"packageDirectory": ["**", "!**/_*", "!**/_*/**", "!src/scripts"]
```

- すべてのディレクトリがパッケージ候補
- `_` で始まるディレクトリはパッケージにしない
- `_` で始まるディレクトリの配下もパッケージにしない
- `src/scripts` は名指しでパッケージにしない（解体までの移行措置）

あるファイルのパッケージは、そのファイルを含む最も近いパッケージディレクトリ。`tags/MainView/tabbar/TabBar.tsx` のパッケージは `tabbar`。`tags/_icon/Arrow.tsx` のパッケージは `tags`。`scripts/album.ts` と `scripts/_util/lazy.ts` のパッケージは `src`。

同じパッケージのファイル同士は、実装ファイルを直接 import してよい。別パッケージの無印 export は import できない。

`indexLoophole` は既定の `true`。`index.ts` は、そのディレクトリ自身ではなく **親ディレクトリ** に属する。`home/AlbumList/index.ts` の所属は `home` パッケージ。`home/index.ts` の所属は `tags` パッケージ。

入れ子の `index.ts` は、一段外のパッケージにだけ公開する。さらに外側へ出すときは、祖先の `index.ts` が再エクスポートする。

CSS / SCSS は JSDoc を付けられないので、`nonTsFiles` で公開のまま扱う。パッケージをまたぐスタイル import は許可する。

公開面は `index.ts` に集約する。パッケージディレクトリの実装ファイルに `/** @public */` は付けない。

## バレルの規則

**パッケージ境界のディレクトリには `index.ts` を置き、公開するモジュールはすべてそこから出す。** 呼び出し側はパッケージのディレクトリを import する。

**非パッケージ境界のディレクトリにはバレルを置かない。** 実装ファイルを直接 import する。

- パッケージ: `import { AlbumList } from '../AlbumList'`
- 非パッケージ: `import { Arrow } from '../../_icon/Arrow'`
- 非パッケージ（`src/scripts`）: `import { Tune } from '../../../scripts/tune'`

入れ子のパッケージをさらに外側へ出すときは、祖先の `index.ts` が再エクスポートする。`Ctxmenu` は `Menubar/index.ts` と `tabbar/index.ts` の両方から出し、`TuneList` は `../tabbar` を import する。

パッケージ内部のファイルは、自分のパッケージの `index.ts` を import しない。副作用だけが必要なパッケージは、`index.ts` で実装を読み込む（`tags/App/index.ts`）。

## 確認

ディレクトリを足す、公開シンボルを増やす、import を変えるときは、次を実行する。

```bash
pnpm --filter @repo/web-app lint
pnpm --filter @repo/web-app lint:tsc
```

`lint` は ESLint と import-lint を含む。パッケージ境界の違反は import-lint が報告する。
