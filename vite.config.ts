import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));

/**
 * One library build, one entry per component.
 *
 * Every component is its own entry so the build can report what each one costs
 * (a consumer that only needs a table should not ship a combobox), and so the
 * numbers in docs/pesos.md come from the artefact that ships, not from a guess.
 * This mirrors the Vue package: same entry names, so a consumer switching
 * stacks imports the same path.
 */
const components = readdirSync(resolve(here, 'src/components'))
  .filter((file: string) => file.endsWith('.tsx'))
  .map((file: string) => file.replace(/\.tsx$/, ''));

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    cssTarget: 'chrome110',
    sourcemap: true,
    lib: {
      entry: {
        index: resolve(here, 'src/index.ts'),
        ...Object.fromEntries(
          components.map((name: string) => [`components/${name}`, resolve(here, `src/components/${name}.tsx`)]),
        ),
      },
      formats: ['es'],
      cssFileName: 'ixaya-ui',
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime', /^@ixaya\/manager-design-tokens/],
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames: '[name][extname]',
      },
    },
  },
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.tsx'],
    setupFiles: ['tests/setup.ts'],
    restoreMocks: true,
    globals: true,
  },
});
