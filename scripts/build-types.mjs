/**
 * Emits the declarations the package advertises (`dist/types/index.d.ts` and one
 * `.d.ts` per component) from src, so a consumer sees the same prop types the
 * components were written with.
 */
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
execFileSync(path.join(ROOT, 'node_modules/.bin/tsc'), ['-p', 'tsconfig.build.json'], { cwd: ROOT, stdio: 'inherit' });
console.log('build-types: dist/types written');
