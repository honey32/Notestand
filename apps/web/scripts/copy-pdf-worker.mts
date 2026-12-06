import { cp, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const destDir = join(root, 'public/app');
await mkdir(destDir, { recursive: true });
await cp(
  join(root, 'node_modules/pdfjs-dist/build/pdf.worker.min.mjs'),
  join(destDir, 'pdf.worker.min.mjs')
);
