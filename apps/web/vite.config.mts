import { createHash } from 'node:crypto';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { cp, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import type { ServerResponse } from 'node:http';
import {
  dirname,
  extname,
  isAbsolute,
  join,
  relative,
  resolve,
} from 'node:path';
import { fileURLToPath } from 'node:url';

import react from '@vitejs/plugin-react';
import {
  defineConfig,
  loadEnv,
  type Plugin,
  type PreviewServer,
  type ViteDevServer,
} from 'vite';

//#region paths
const webRoot = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(webRoot, '../..');
const firebasePublicDir = join(webRoot, 'public');
const outDir = join(webRoot, 'public/app');
const pdfjsDir = join(webRoot, 'node_modules/pdfjs-dist');
//#endregion

//#region mimeTypes
const mimeTypes: Record<string, string> = {
  '.bcmap': 'application/octet-stream',
  '.css': 'text/css; charset=utf-8',
  '.gif': 'image/gif',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.wasm': 'application/wasm',
  '.webmanifest': 'application/manifest+json',
  '.xml': 'application/xml; charset=utf-8',
};
//#endregion

//#region staticFiles
function isInside(root: string, target: string) {
  const rel = relative(root, target);
  return rel === '' || (!rel.startsWith('..') && !isAbsolute(rel));
}

function resolveSafe(root: string, urlPath: string) {
  const decoded = decodeURIComponent(urlPath.split('?')[0] ?? '');
  const resolved = resolve(root, `.${decoded}`);
  return isInside(root, resolved) ? resolved : null;
}

function sendFile(res: ServerResponse, filePath: string) {
  const type =
    mimeTypes[extname(filePath).toLowerCase()] ?? 'application/octet-stream';
  res.statusCode = 200;
  res.setHeader('Content-Type', type);
  createReadStream(filePath).pipe(res);
}

function trySendFile(res: ServerResponse, filePath: string | null) {
  if (!filePath || !existsSync(filePath) || !statSync(filePath).isFile()) {
    return false;
  }
  sendFile(res, filePath);
  return true;
}
//#endregion

//#region buildStatic
async function copyDir(from: string, to: string) {
  await mkdir(to, { recursive: true });
  await cp(from, to, { recursive: true, force: true });
}

async function copyBuildStatic() {
  await mkdir(outDir, { recursive: true });
  await copyDir(join(pdfjsDir, 'cmaps'), join(outDir, 'cmaps'));
  await copyDir(join(pdfjsDir, 'wasm'), join(outDir, 'wasm'));
  await cp(
    join(pdfjsDir, 'build/pdf.worker.min.mjs'),
    join(outDir, 'pdf.worker.min.mjs')
  );
  await copyDir(join(webRoot, 'icons'), join(outDir, 'icons'));
  await cp(
    join(webRoot, 'notestand.webmanifest'),
    join(outDir, 'notestand.webmanifest')
  );
}

async function listFiles(dir: string, base = dir): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await listFiles(full, base)));
      continue;
    }
    files.push(relative(base, full).replaceAll('\\', '/'));
  }
  return files;
}

async function writeServiceWorker() {
  const files = (await listFiles(outDir))
    .filter((file) => file !== 'service-worker.js' && !file.endsWith('.map'))
    .map((file) => `/app/${file}`)
    .sort();
  const version = createHash('sha256')
    .update(files.join('\n'))
    .digest('hex')
    .slice(0, 8);
  const source = await readFile(join(webRoot, 'service-worker.js'), 'utf8');
  const output = source
    .replace("const version = 'dev';", `const version = '${version}';`)
    .replace(
      'const manifest = [];',
      `const manifest = ${JSON.stringify(files)};`
    );
  await writeFile(join(outDir, 'service-worker.js'), output);
}
//#endregion

//#region middleware
function serveDevAsset(urlPath: string, res: ServerResponse) {
  if (urlPath === '/app/notestand.webmanifest') {
    return trySendFile(res, join(webRoot, 'notestand.webmanifest'));
  }
  if (urlPath === '/app/service-worker.js') {
    return trySendFile(res, join(webRoot, 'service-worker.js'));
  }
  if (urlPath === '/app/pdf.worker.min.mjs') {
    return trySendFile(res, join(pdfjsDir, 'build/pdf.worker.min.mjs'));
  }
  if (urlPath.startsWith('/app/icons/')) {
    return trySendFile(
      res,
      resolveSafe(join(webRoot, 'icons'), urlPath.slice('/app/icons'.length))
    );
  }
  if (urlPath.startsWith('/app/cmaps/')) {
    return trySendFile(
      res,
      resolveSafe(join(pdfjsDir, 'cmaps'), urlPath.slice('/app/cmaps'.length))
    );
  }
  if (urlPath.startsWith('/app/wasm/')) {
    return trySendFile(
      res,
      resolveSafe(join(pdfjsDir, 'wasm'), urlPath.slice('/app/wasm'.length))
    );
  }
  return false;
}

function serveFirebasePublic(urlPath: string, res: ServerResponse) {
  if (urlPath === '/app' || urlPath.startsWith('/app/')) {
    return false;
  }
  const relativePath = urlPath === '/' ? '/index.html' : urlPath;
  const filePath = resolveSafe(firebasePublicDir, relativePath);
  if (trySendFile(res, filePath)) {
    return true;
  }
  if (!extname(relativePath)) {
    return trySendFile(
      res,
      resolveSafe(firebasePublicDir, `${relativePath}.html`)
    );
  }
  return false;
}

function redirectBareAppBase(reqUrl: string, res: ServerResponse) {
  const queryIndex = reqUrl.indexOf('?');
  const urlPath = queryIndex === -1 ? reqUrl : reqUrl.slice(0, queryIndex);
  if (urlPath !== '/app') {
    return false;
  }
  const query = queryIndex === -1 ? '' : reqUrl.slice(queryIndex);
  res.statusCode = 301;
  res.setHeader('Location', `/app/${query}`);
  res.end();
  return true;
}

function attachStaticMiddleware(
  server: ViteDevServer | PreviewServer,
  dev: boolean
) {
  server.middlewares.use((req, res, next) => {
    const reqUrl = req.url ?? '';
    if (redirectBareAppBase(reqUrl, res)) {
      return;
    }
    const urlPath = reqUrl.split('?')[0] ?? '';
    if (dev && serveDevAsset(urlPath, res)) {
      return;
    }
    if (serveFirebasePublic(urlPath, res)) {
      return;
    }
    next();
  });
}
//#endregion

//#region plugin
function notestandStaticPlugin(): Plugin {
  return {
    name: 'notestand-static',
    configureServer(server) {
      attachStaticMiddleware(server, true);
    },
    configurePreviewServer(server) {
      attachStaticMiddleware(server, false);
    },
    async closeBundle() {
      await copyBuildStatic();
      await writeServiceWorker();
    },
  };
}
//#endregion

//#region config
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, repoRoot, '');
  const gdApiKey = env.GD_API_KEY ?? process.env.GD_API_KEY ?? '';
  const gdClientId = env.GD_CLIENT_ID ?? process.env.GD_CLIENT_ID ?? '';

  return {
    base: '/app/',
    envDir: repoRoot,
    publicDir: false,
    plugins: [react(), notestandStaticPlugin()],
    css: {
      preprocessorOptions: {
        scss: {
          loadPaths: [join(webRoot, 'src/app')],
        },
      },
    },
    define: {
      'process.env.GD_API_KEY': JSON.stringify(gdApiKey),
      'process.env.GD_CLIENT_ID': JSON.stringify(gdClientId),
    },
    server: {
      port: 5000,
      strictPort: true,
    },
    preview: {
      port: 5000,
      strictPort: true,
    },
    build: {
      outDir,
      emptyOutDir: true,
      sourcemap: true,
    },
  };
});
//#endregion
