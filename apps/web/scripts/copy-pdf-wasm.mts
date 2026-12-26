import { cp, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dest = join(root, 'public/app/wasm');
await mkdir(dest, { recursive: true });
await cp(join(root, 'node_modules/pdfjs-dist/wasm'), dest, {
  recursive: true,
  force: true,
});
