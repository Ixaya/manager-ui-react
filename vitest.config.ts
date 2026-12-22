import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// Los tests de a11y montan 31 componentes y ejecutan axe-core dentro de jsdom: en una
// máquina con poca memoria o CPU un solo caso pasa de los 5 s por defecto y, al expirar,
// deja axe con una corrida viva, de modo que los 30 siguientes mueren con «Axe is already
// running» en vez de con su propio motivo. El techo sube a 20 s y los ficheros se ejecutan
// de uno en uno (RSS pico del árbol 750 MB -> 457 MB, coste +1,6 s de pared). Ninguna
// aserción cambia: es tiempo y memoria, no cobertura.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: false,
    include: ['tests/**/*.test.tsx'],
    setupFiles: ['tests/setup.ts'],
    css: false,
    testTimeout: 20000,
    fileParallelism: false,
  },
});
