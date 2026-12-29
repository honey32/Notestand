import { cp, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const destDir = join(root, 'public/app');
await mkdir(join(destDir, 'icons'), { recursive: true });
await cp(join(root, 'icons'), join(destDir, 'icons'), {
  recursive: true,
  force: true,
});
await cp(
  join(root, 'notestand.webmanifest'),
  join(destDir, 'notestand.webmanifest')
);
