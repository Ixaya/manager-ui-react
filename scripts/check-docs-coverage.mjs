/**
 * Coverage gate: no component without a documented section.
 *
 * Reads the registry (the contract) and the gallery's page map, and fails when a
 * component has no page to live on or a page that does not exist. A design system
 * with a component nobody documents is a component that gets used wrong.
 *
 *   node scripts/check-docs-coverage.mjs
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const registry = JSON.parse(readFileSync(path.join(ROOT, 'src/registry.json'), 'utf8'));
const sections = readFileSync(path.join(ROOT, 'gallery/src/sections.ts'), 'utf8');

const pageIds = [...sections.matchAll(/\{\s*id: '([a-z]+)',/g)].map((match) => match[1]);
const mapped = [...sections.matchAll(/^\s{2}(Mgr[A-Za-z]+): '([a-z]+)',$/gm)].map((match) => ({
  component: match[1],
  page: match[2],
}));

const problems = [];
const documented = new Set(mapped.map((entry) => entry.component));

for (const component of registry.components) {
  if (!documented.has(component.name)) problems.push(`${component.name}: no page in gallery/src/sections.ts`);
}
for (const entry of mapped) {
  if (!registry.components.some((component) => component.name === entry.component)) {
    problems.push(`${entry.component}: documented in the gallery but absent from src/registry.json`);
  }
  if (!pageIds.includes(entry.page)) problems.push(`${entry.component}: page "${entry.page}" does not exist`);
}

if (problems.length > 0) {
  console.error(`docs-coverage: ${problems.length} problem(s)`);
  for (const problem of problems) console.error('  ' + problem);
  process.exit(1);
}

console.log(
  `docs-coverage: ${registry.components.length}/${registry.components.length} components documented, ` +
    `${pageIds.length} pages, ${mapped.length} sections mapped`,
);
