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
