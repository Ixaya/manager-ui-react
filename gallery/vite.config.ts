import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const root = resolve(here, '..');

/**
 * The gallery is documentation, not the library: it imports the package the way
 * a consumer would (`@ixaya/manager-ui-react`), so the page proves the exported
 * surface and not a private path.
 */
export default defineConfig({
  root: here,
  base: './',
  plugins: [react()],
  resolve: {
    alias: [
      // The package's CSS entry, for the local build: the published `./css` is
      // the bundle Vite emits, and it does not exist before the first build.
      { find: '@ixaya/manager-ui-react/css', replacement: resolve(root, 'src/styles/index.css') },
      { find: '@ixaya/manager-ui-react', replacement: resolve(root, 'src/index.ts') },
    ],
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2020',
  },
});
