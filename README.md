# Notestand

Pdf music score viewer — https://notestand.bearwapps.com/

## Monorepo

pnpm workspaces + [Turborepo](https://turborepo.dev/).

| Package              | Path       |
| -------------------- | ---------- |
| `notestand_monorepo` | `.`        |
| `@repo/web-app`      | `apps/web` |

```bash
pnpm install
pnpm run dev      # start web app
pnpm run build    # production build
pnpm run deploy   # build + firebase deploy
```
