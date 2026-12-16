/**
 * Copies the built gallery of `@ixaya/manager-ui-vue` into `gallery/public/vue`,
 * where this gallery serves it for the `#/parity` page: the same form, rendered by
 * both packages, measured in the same browser.
 *
 *   node scripts/copy-vue-gallery.mjs --from ../manager-ui-vue-src/gallery/dist
 *
 * Not part of the published package; the copy is not committed (the Vue gallery
 * is its own artefact and its own deployment).
 */
import { cpSync, existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const fromIndex = args.indexOf('--from');
const from = path.resolve(ROOT, fromIndex === -1 ? '../manager-ui-vue-src/gallery/dist' : args[fromIndex + 1]);
const to = path.join(ROOT, 'gallery/public/vue');

if (!existsSync(path.join(from, 'index.html'))) {
  console.error(`copy-vue-gallery: no index.html in ${from} — build the Vue gallery first`);
  process.exit(1);
}

cpSync(from, to, { recursive: true });
const html = readFileSync(path.join(to, 'index.html'), 'utf8');
console.log(`copy-vue-gallery: ${from} → gallery/public/vue (${html.length} B of HTML)`);
