import { fileURLToPath } from 'node:url';
import { defineMain } from '@storybook/react-vite/node';

function pdfWorkerPlugin() {
  return {
    name: 'pdfjs-worker-for-vite',
    enforce: 'pre',
    transform(code, id) {
      const normalized = id.replaceAll('\\', '/');
      if (
        !normalized.endsWith('/src/app/MainView/Score/pdf/PdfView/PdfView.tsx')
      )
        return null;
      if (!code.includes("'/app/pdf.worker.min.mjs'")) return null;
      const replaced = code.replace(
        "'/app/pdf.worker.min.mjs'",
        'pdfWorkerUrl'
      );
      return {
        code: `import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'\n${replaced}`,
        map: null,
      };
    },
  };
}

export default defineMain({
  framework: '@storybook/react-vite',
  stories: ['../src/**/*.stories.tsx'],
  staticDirs: [
    { from: '../node_modules/pdfjs-dist/wasm', to: '/app/wasm' },
    { from: '../node_modules/pdfjs-dist/cmaps', to: '/app/cmaps' },
  ],
  core: {
    disableTelemetry: true,
  },
  async viteFinal(config) {
    config.plugins = [...(config.plugins ?? []), pdfWorkerPlugin()];
    config.css ??= {};
    config.css.preprocessorOptions ??= {};
    const scss = config.css.preprocessorOptions.scss ?? {};
    scss.loadPaths = [fileURLToPath(new URL('../src/app', import.meta.url))];
    config.css.preprocessorOptions.scss = scss;
    return config;
  },
});
