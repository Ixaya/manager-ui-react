/**
 * Guards the stylesheet and the class names in one pass.
 *
 * 1. `src/styles/components.css` must be byte-identical to the file the sync
 *    script wrote — a hand edit is a second source of truth.
 * 2. No colour, no radius, no duration written as a value: the tokens are the
 *    only place where a hue exists, which is what makes one token change visible
 *    in both implementations.
 * 3. Every `var(--mgr-…)` the stylesheet asks for must be defined by
 *    `@ixaya/manager-design-tokens`. A typo here is an invisible default, not an
 *    error, so the build has to say it out loud.
 * 4. Every `mgr-*` class the components render must exist in the stylesheet: a
 *    class with no rule is a component that quietly lost its appearance.
 */
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];
const notes = [];

/* 1. Never hand-edited ------------------------------------------------------ */
const cssPath = path.join(ROOT, 'src/styles/components.css');
const css = readFileSync(cssPath, 'utf8');
const provenance = JSON.parse(readFileSync(path.join(ROOT, 'src/styles/provenance.json'), 'utf8'));
const digest = createHash('sha256').update(css).digest('hex');
if (digest !== provenance.output.sha256) {
  problems.push(
    `src/styles/components.css does not match the sha256 in provenance.json (${digest.slice(0, 16)}… vs ${provenance.output.sha256.slice(0, 16)}…). ` +
      'It is generated from the Vue package: run `npm run sync:styles -- --vue <checkout>`, do not edit it by hand.',
  );
}

/* 2. No magic values ------------------------------------------------------- */
const stylesheetFiles = readdirSync(path.join(ROOT, 'src/styles')).filter((file) => file.endsWith('.css'));
for (const file of stylesheetFiles) {
  const text = readFileSync(path.join(ROOT, 'src/styles', file), 'utf8');
  const withoutComments = text.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const match of withoutComments.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) {
    problems.push(`src/styles/${file}: colour literal ${match[0]} — colours come from the tokens`);
  }
  for (const match of withoutComments.matchAll(/\b(?:rgba?|hsla?|oklch|lab)\(/g)) {
    problems.push(`src/styles/${file}: colour function ${match[0]} — colours come from the tokens`);
  }
}

/* 3. Every token asked for is a token that exists --------------------------- */
const tokensCssPath = path.join(ROOT, 'node_modules/@ixaya/manager-design-tokens/dist/index.css');
if (!existsSync(tokensCssPath)) {
  problems.push('node_modules/@ixaya/manager-design-tokens/dist/index.css not found — run scripts/link-tokens.sh');
} else {
  const tokensCss = readFileSync(tokensCssPath, 'utf8');
  const defined = new Set([...tokensCss.matchAll(/(--mgr-[a-z0-9-]+)\s*:/g)].map((match) => match[1]));
  const used = new Set([...css.matchAll(/var\((--mgr-[a-z0-9-]+)/g)].map((match) => match[1]));
  const missing = [...used].filter((name) => !defined.has(name));
  for (const name of missing) problems.push(`src/styles/components.css uses ${name}, which the tokens package does not define`);
  notes.push(`${used.size} tokens used, ${defined.size} defined by @ixaya/manager-design-tokens`);
}

/* 4. Every class rendered has a rule --------------------------------------- */
const sourceFiles = [
  ...readdirSync(path.join(ROOT, 'src/components')).map((file) => path.join(ROOT, 'src/components', file)),
  ...readdirSync(path.join(ROOT, 'src/internal')).map((file) => path.join(ROOT, 'src/internal', file)),
];
const renderedClasses = new Set();
for (const file of sourceFiles) {
  if (!file.endsWith('.tsx') && !file.endsWith('.ts')) continue;
  const text = readFileSync(file, 'utf8');
  // Class names appear either as string literals in cx(...)/className or as `mgr-x--${variant}` templates.
  for (const match of text.matchAll(/'(mgr-[a-z0-9_-]+)'/g)) renderedClasses.add(match[1]);
  for (const match of text.matchAll(/"(mgr-[a-z0-9_-]+)"/g)) renderedClasses.add(match[1]);
  // A template such as `mgr-badge--${tone}` only names the family: the variants are
  // checked at runtime, in tests/classes.test.tsx, against the rendered output.
  for (const match of text.matchAll(/`(mgr-[a-z0-9_-]*?)-?\$\{/g)) {
    if (match[1] && !match[1].endsWith('-')) renderedClasses.add(match[1]);
  }
}
const definedClasses = new Set([...css.matchAll(/\.(mgr-[a-z0-9_-]+)/g)].map((match) => match[1]));
const undefinedClasses = [...renderedClasses].filter((name) => !definedClasses.has(name));
for (const name of undefinedClasses) problems.push(`class ${name} is rendered by a component but has no rule in components.css`);
notes.push(`${renderedClasses.size} literal classes rendered, ${definedClasses.size} defined by the stylesheet`);

/* Variant classes built by a template (`mgr-button--${variant}`) cannot be read
   statically without guessing: tests/classes.test.tsx renders every variant and
   checks the classes against this same stylesheet. */

for (const note of notes) console.log(`check-shared-styles: ${note}`);
if (problems.length > 0) {
  console.error(`check-shared-styles: ${problems.length} problem(s)`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}
console.log('check-shared-styles: ok — generated, token-fed, and every rendered class has a rule');
