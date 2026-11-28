import { cp, mkdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dest = join(root, 'public/app/cmaps');
await mkdir(dest, { recursive: true });
await cp(join(root, 'node_modules/pdfjs-dist/cmaps'), dest, {
  recursive: true,
  force: true,
});
