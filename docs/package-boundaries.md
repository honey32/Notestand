# パッケージ境界とディレクトリ

`apps/web/src` のディレクトリ分割、import-lint のパッケージ境界、バレルの置き方を定める。設定の正は `apps/web/.importlintrc.jsonc`。

## src 以下のディレクトリ構造

`apps/web/src/` は、画面とドメインを `app`、汎用ユーティリティを `_util` に分ける。起動とルーティングは `app` 直下に置く。

```
src/
  app/                 画面、ドメイン、起動、ルーティング
    home/              ホーム画面
      Home/
      AlbumList/
      AccountInfo/
      LanguageSelect/
      NewAlbum/
      NendAd.tsx
      index.ts
    MainView/          閲覧画面
      tabbar/
        MbTabList/
        Menubar/
        index.ts
      TuneList/
      Score/
        pdf/
          PdfView/
          _useScoreLoader.ts
          index.ts
        index.ts
      index.ts
    _common/           非パッケージ。app 内の共通部品
      LoadingSpinner/
      ripple/
    _models/           Album / Tune
      index.ts
    _icon/             アイコン
      index.ts
    _dao/              永続化と Drive アクセス
      index.ts
    _back/             Google Drive / Identity
      index.ts
    _stores/           スコア、テーマなどの状態
      index.ts
    _i18n/             国際化
      index.ts
    App.tsx
    router.ts
    main.ts
  _util/               非パッケージ。アプリ非依存の汎用処理
```

`app` は画面の入れ子に合わせる。一つのコンポーネントは一つのコロケーション用ディレクトリに置き、そのディレクトリがパッケージになる。`home` と `MainView` は画面単位のパッケージ。その下のディレクトリは、その画面を構成する部品のパッケージ。さらに内側の `MbTabList` / `Menubar` / `pdf` / `PdfView` も、親の構成要素としてパッケージにする。

`_models`、`_icon`、`_dao`、`_back`、`_stores`、`_i18n` もパッケージにする。

`_common` は非パッケージ。中のファイルは親パッケージ `app` に属する。`_common/LoadingSpinner/` と `_common/ripple/` も `_common` 配下なのでパッケージにしない。公開は `index.ts` にまとめ、`#app/_common/LoadingSpinner` と `#app/_common/ripple` から読む。

`_util` も非パッケージで、親パッケージ `src` に属する。

`Album` と `Tune` は `app/_models` に置く。`_dao` と `_back` は `_models` だけを読み、`_stores` は読まない。スコア、テーマなど、画面から使う状態のモジュールは `app/_stores` に置く。国際化は `app/_i18n` に置く。

## import-lint のパッケージ境界

`package-access` は `defaultImportability: "package"`。無印の `export` は、そのファイルが属するパッケージの内側からだけ import できる。

`packageDirectory` は次のとおり。

```jsonc
"packageDirectory": [
  "**",
  "!**/_util",
  "!**/_util/**",
  "!**/_common",
  "!**/_common/**"
]
```

- すべてのディレクトリがパッケージ候補
- `_util` と `_common` はパッケージにしない
- `_util` と `_common` の配下もパッケージにしない

あるファイルのパッケージは、そのファイルを含む最も近いパッケージディレクトリ。`app/MainView/tabbar/TabBar.tsx` のパッケージは `tabbar`。`app/_icon/Arrow.tsx` のパッケージは `_icon`。`app/_models/album.ts` のパッケージは `_models`。`app/_stores/state.ts` のパッケージは `_stores`。`app/_common/ripple/ripple.ts` のパッケージは `app`。`_util/lazy.ts` のパッケージは `src`。

同じパッケージのファイル同士は、実装ファイルを直接 import してよい。別パッケージの無印 export は import できない。

`indexLoophole` は既定の `true`。`index.ts` は、そのディレクトリ自身ではなく **親ディレクトリ** に属する。`home/AlbumList/index.ts` の所属は `home` パッケージ。`home/index.ts` の所属は `app` パッケージ。`_dao/index.ts` の所属は `app` パッケージ。

入れ子の `index.ts` は、一段外のパッケージにだけ公開する。さらに外側へ出すときは、祖先の `index.ts` が再エクスポートする。

CSS / SCSS は JSDoc を付けられないので、`nonTsFiles` で公開のまま扱う。パッケージをまたぐスタイル import は許可する。

公開面は `index.ts` に集約する。パッケージディレクトリの実装ファイルに `/** @public */` は付けない。

## バレルの規則

**パッケージ境界のディレクトリには `index.ts` を置き、公開するモジュールはすべてそこから出す。** 呼び出し側はパッケージの公開面を import する。同じディレクトリなら相対パス、それ以外は subpath import の別名を使う。`apps/web/package.json` の `imports` がワイルドカードで、`#app/*` は `index.ts`、`#_util/*` は実装ファイルへ対応させる。対応先に実ファイルを書くので、呼び出し側は `index.ts` を省略できる。`app` は例外で、バレルを置かず `main.ts` を直接読む。

**非パッケージ境界のディレクトリにはバレルを置かない。** 実装ファイルを直接 import する。`_common` の部品は、ほかの部品と同じく `index.ts` から出し、`#app/_common/...` で読む。

- パッケージ: `import { AlbumList } from '#app/home/AlbumList'`
- パッケージ（`app/_dao`）: `import { DAO } from '#app/_dao'`
- パッケージ（`app/_models`）: `import { Tune } from '#app/_models'`
- パッケージ（`app/_stores`）: `import { useQueryParam } from '#app/_stores'`
- パッケージ（`app/_i18n`）: `import { useLocale } from '#app/_i18n'`
- パッケージ（`app/_icon`）: `import { Arrow } from '#app/_icon'`
- 非パッケージ（`app/_common`）: `import { activateRipple } from '#app/_common/ripple'`
- 非パッケージ（`src/_util`）: `import { run } from '#_util/lazy'`
- 同じディレクトリ: `import { Score } from './Score'`

入れ子のパッケージをさらに外側へ出すときは、祖先の `index.ts` が再エクスポートする。`Ctxmenu` は `Menubar/index.ts` と `tabbar/index.ts` の両方から出し、`TuneList` は `#app/MainView/tabbar` を import する。`router.ts` は `./home` と `./MainView` を import する。

パッケージ内部のファイルは、自分のパッケージの `index.ts` を import しない。`app` はバレルを置かない。HTML は `main.ts` を直接読み、`main.ts` は `App.tsx` と `_back` を直接読む。`_back/index.ts` は `gdrive` を読み込み、Drive 初期化の副作用を起こす。

## 確認

ディレクトリを足す、公開シンボルを増やす、import を変えるときは、次を実行する。

```bash
pnpm --filter @repo/web-app lint
pnpm --filter @repo/web-app lint:tsc
```

`lint` は ESLint と import-lint を含む。パッケージ境界の違反は import-lint が報告する。
