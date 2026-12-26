import { manifest, version } from '@parcel/service-worker';

const extra = [
  '/app/pdf.worker.min.mjs',
  '/app/wasm/jbig2.wasm',
  '/app/wasm/jbig2_nowasm_fallback.js',
  '/app/wasm/openjpeg.wasm',
  '/app/wasm/openjpeg_nowasm_fallback.js',
  '/app/wasm/qcms_bg.wasm',
  '/app/wasm/quickjs-eval.wasm',
  '/app/wasm/quickjs-eval.js',
];

async function install() {
  const cache = await caches.open(version);
  await cache.addAll(manifest.concat(extra));
}
addEventListener('install', (e) => e.waitUntil(install()));

async function activate() {
  const keys = await caches.keys();
  await Promise.all(keys.map((key) => key !== version && caches.delete(key)));
}
addEventListener('activate', (e) => e.waitUntil(activate()));
