import { readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const ROOT = path.dirname(fileURLToPath(import.meta.url));

/**
 * One entry per component as well as the barrel: that is what makes the
 * per-component weight in `npm run build` a measured number instead of a guess,
 * and what lets a host import `@ixaya/manager-ui-react/components/MgrButton`
 * without pulling the other twenty-six.
 */
const components = Object.fromEntries(
  readdirSync(path.join(ROOT, 'src/components'))
    .filter((file) => file.endsWith('.tsx'))
    .map((file) => [`components/${file.replace(/\.tsx$/, '')}`, path.join(ROOT, 'src/components', file)]),
);

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2022',
    outDir: 'dist',
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: {
      entry: { index: path.join(ROOT, 'src/index.ts'), ...components },
      formats: ['es'],
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime', '@ixaya/manager-design-tokens'],
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames: 'ixaya-ui.css',
      },
    },
    reportCompressedSize: false,
  },
});
