/**
 * The component files of the Vue package that this one has to mirror.
 *
 * Not "every `.vue` in `src/components`": the Vue repository also keeps gallery
 * furniture there (`Demo.vue`, the wrapper that renders a documentation section),
 * which no consumer imports. The package API is what `src/index.ts` imports, so
 * that is the list. A component the Vue package exports and this one does not is
 * a hole; a gallery helper is not.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';

export function packageComponentFiles(vueRoot) {
  const indexPath = path.join(vueRoot, 'src/index.ts');
  const index = readFileSync(indexPath, 'utf8');
  const files = [...index.matchAll(/from '\.\/components\/([A-Za-z0-9_]+)\.vue'/g)].map(
    (match) => `${match[1]}.vue`,
  );
  if (files.length === 0) {
    throw new Error(`could not read the component list out of ${indexPath}`);
  }
  return [...new Set(files)].sort();
}
