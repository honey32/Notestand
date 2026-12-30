# Notestand

Pdf music score viewer — https://notestand.bearwapps.com/

## Monorepo

pnpm workspaces + [Turborepo](https://turborepo.dev/).

- `notestand_monorepo`
  - Path: `.`
- `@repo/web-app`
  - Path: `apps/web`
- `@repo/util`
  - Path: `packages/util`
- `@repo/tsconfig`
  - Path: `packages/tsconfig`

```bash
pnpm install
pnpm run web#dev      # start web app
pnpm run web#build    # production build
pnpm run web#deploy   # build + firebase deploy
```

## TypeScript と typescript-eslint

いまは TypeScript を二つ入れている。

- `typescript`
  - 実体: TypeScript 6.0.3
  - 役割: typescript-eslint が `import` する JS の compiler API
- `@typescript/native`
  - 実体: TypeScript 7.1.2
  - 役割: `tsc` と、lint が型情報を取る native backend（`tsgo`）

```mermaid
flowchart TB
  subgraph installed["インストールしているパッケージ"]
    ts6["typescript<br/>TypeScript 6.0.3<br/>JS の compiler API"]
    ts7["@typescript/native<br/>TypeScript 7.1.2<br/>Go 製コンパイラ tsgo"]
  end

  tsc["tsc<br/>lint:tsc"]
  tseslint["typescript-eslint"]
  eslint["ESLint"]

  ts7 -->|"tsc コマンド"| tsc
  ts6 -->|"import する API"| tseslint
  ts7 -->|"型情報<br/>EXPERIMENTAL_backend: tsgo"| tseslint
  tseslint --> eslint
```

`apps/web/eslint.config.mts` は `projectService.EXPERIMENTAL_backend: 'tsgo'` を指定している。typescript-eslint は内部で TypeScript 6 の API を使い、型の問い合わせだけ TypeScript 7.1 へ送る。`typescript` を 7 系へ上げると、読み込み時に止まる。Dependabot もそのため `typescript` の 7 系を止めている。

typescript-eslint が TypeScript 7 だけでも動くようになったら、次の順で寄せる。追跡先は [typescript-eslint#13496](https://github.com/typescript-eslint/typescript-eslint/issues/13496)。

1. typescript-eslint のリリースノートで、`typescript` に TypeScript 7 だけが入っていれば動くことを確認する
2. `pnpm-workspace.yaml` の catalog で `typescript` を 7 系にし、`@typescript/native` を外す
3. `@repo/web-app` と `@repo/util` の `package.json` から `@typescript/native` を外す
4. `apps/web/eslint.config.mts` の `EXPERIMENTAL_backend` を、その時点の案内に合わせる。標準になったら指定を外す
5. `.github/dependabot.yml` の `typescript` 7 系 ignore を外す
6. `pnpm install` のあと、`tsc -v` が 7 系であること、`pnpm run lint`、`pnpm test`、`pnpm run web#build` が通ることを確認する
