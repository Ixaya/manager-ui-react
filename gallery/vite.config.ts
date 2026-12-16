import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root: ROOT,
  base: './',
  plugins: [react()],
  resolve: {
    alias: {
      '@ixaya/manager-ui-react': path.resolve(ROOT, '../src/index.ts'),
      '@ixaya/manager-design-tokens/css': path.resolve(
        ROOT,
        '../node_modules/@ixaya/manager-design-tokens/dist/index.css',
      ),
    },
  },
  build: {
    outDir: path.resolve(ROOT, 'dist'),
    emptyOutDir: true,
  },
});
