# Notestand

Pdf music score viewer — https://notestand.bearwapps.com/

## Monorepo

pnpm workspaces + [Turborepo](https://turborepo.dev/).

| Package              | Path                |
| -------------------- | ------------------- |
| `notestand_monorepo` | `.`                 |
| `@repo/web-app`      | `apps/web`          |
| `@repo/util`         | `packages/util`     |
| `@repo/tsconfig`     | `packages/tsconfig` |

```bash
pnpm install
pnpm run web#dev      # start web app
pnpm run web#build    # production build
pnpm run web#deploy   # build + firebase deploy
```
