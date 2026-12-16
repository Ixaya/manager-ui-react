/**
 * No-magic-values gate, in its React edition.
 *
 * The promise of the design system is that a component cannot step outside the
 * tokens. This script is what makes that promise checkable instead of aspirational:
 * it reads the CSS of every component and fails on a colour, a font stack, a
 * shadow, a z-index or a duration that was typed by hand.
 *
 * It also checks that every `var(--mgr-*)` a component reads exists in the token
 * stylesheet, and that every `mgr-*` class the JSX types is defined in some
 * stylesheet. A mistyped variable or class is silent: the declaration is dropped
 * and the control falls back to a browser default.
 *
 *   node scripts/check-no-magic-values.mjs
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// The library and the gallery that documents it: a colour typed by hand in the
// documentation is the same mistake as one typed in a component.
const TREES = [path.join(ROOT, 'src'), path.join(ROOT, 'gallery/src')];

const files = [];
function walk(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(absolute);
    else if (/\.(css|tsx|ts)$/.test(entry.name)) files.push(absolute);
  }
}
for (const tree of TREES) walk(tree);

/** CSS lives in .css files; a .tsx has no stylesheet of its own. */
const cssOf = (file, source) => (file.endsWith('.css') ? source : '');

const RULES = [
  {
    name: 'colour literal',
    pattern: /(?<![\w-])(#[0-9a-fA-F]{3,8}\b|\b(?:rgb|rgba|hsl|hsla|oklch|oklab|lab|lch)\([^)]*\))/g,
    why: 'a colour is a token or it does not exist',
  },
  {
    name: 'font stack',
    pattern: /font-family:\s*([^;{}]*)/g,
    value: (match) => match[1].trim(),
    why: 'the family comes from --mgr-font-family-*',
    accepts: (value) => value.startsWith('var('),
  },
  {
    name: 'shadow literal',
    pattern: /box-shadow:\s*([^;{}]*)/g,
    value: (match) => match[1].trim(),
    why: 'elevation comes from --mgr-shadow-*',
    accepts: (value) => value.startsWith('var(--mgr-shadow-') || value === 'none',
  },
  { name: 'z-index literal', pattern: /z-index:\s*\d+/g, why: 'stacking comes from --mgr-z-*' },
  { name: 'duration literal', pattern: /(?<![\w-])\d+m?s\b/g, why: 'a duration comes from --mgr-duration-*' },
];

const problems = [];
let checked = 0;

let tokensCss = null;
try {
  const resolved = createRequire(import.meta.url).resolve('@ixaya/manager-design-tokens/css');
  if (existsSync(resolved)) tokensCss = readFileSync(resolved, 'utf8');
} catch {
  tokensCss = null;
}

for (const file of files) {
  const source = readFileSync(file, 'utf8');
  const relative = path.relative(ROOT, file);
  const css = cssOf(file, source);
  if (!css) continue;
  checked += 1;

  for (const [open, close, label] of [
    ['(', ')', 'parenthesis'],
    ['{', '}', 'brace'],
  ]) {
    let depth = 0;
    for (const character of css) {
      if (character === open) depth += 1;
      if (character === close) depth -= 1;
      if (depth < 0) {
        problems.push(`${relative}: closing ${label} with nothing open`);
        depth = 0;
      }
    }
    if (depth !== 0) problems.push(`${relative}: ${depth} unclosed ${label}(s) at the end of the stylesheet`);
  }

  for (const rule of RULES) {
    for (const match of css.matchAll(rule.pattern)) {
      if (rule.accepts && rule.accepts(rule.value ? rule.value(match) : match[0])) continue;
      const index = match.index ?? 0;
      const lineStart = css.lastIndexOf('\n', index) + 1;
      const lineEnd = css.indexOf('\n', index);
      const declaration = css.slice(lineStart, lineEnd === -1 ? undefined : lineEnd);
      if (/mgr-allow/.test(declaration)) continue;
      if (/^\s*0(\.0+)?m?s\b/.test(match[0]) || /transition[^:]*:\s*none/.test(declaration)) continue;
      problems.push(`${relative}:${css.slice(0, index).split('\n').length}: ${rule.name} "${match[0].trim()}" — ${rule.why}`);
    }
  }
}

/** Phase two: every var(--mgr-*) exists in the token stylesheet. */
const unknown = new Set();
let defined = 0;
if (tokensCss) {
  const declared = new Set([...tokensCss.matchAll(/(--mgr-[a-z0-9-]+)\s*:/g)].map((match) => match[1]));
  defined = declared.size;
  for (const file of files) {
    const source = readFileSync(file, 'utf8');
    for (const match of source.matchAll(/var\(\s*(--mgr-[a-z0-9-]+)(.)?/g)) {
      // `var(--mgr-space-${step})` is built at runtime and checked by the browser pass.
      if (match[2] === '$') continue;
      if (!declared.has(match[1])) unknown.add(`${path.relative(ROOT, file)} → ${match[1]}`);
    }
  }
}
if (unknown.size > 0) {
  console.error(`no-magic-values: ${unknown.size} reference(s) to a variable the tokens do not define:`);
  for (const entry of unknown) console.error('  ' + entry);
  process.exit(1);
}

/** Phase three: every mgr-* class typed in JSX is defined in a stylesheet. */
const definedClasses = new Set();
for (const file of files) {
  if (!file.endsWith('.css')) continue;
  for (const match of readFileSync(file, 'utf8').matchAll(/\.([a-zA-Z][a-zA-Z0-9_-]*)/g)) definedClasses.add(match[1]);
}

const typedClasses = new Set();
for (const file of files) {
  if (!/\.tsx?$/.test(file)) continue;
  const source = readFileSync(file, 'utf8');
  for (const match of source.matchAll(/['"`](mgr-[a-zA-Z0-9_-]+)['"`]/g)) typedClasses.add(match[1]);
  // Class names built as `mgr-chip--${tone}` are checked by the browser pass.
}

/**
 * A transition prefix (`useEnterTransition(open, 'mgr-menu')`) is not a class:
 * what has to exist is the pair of classes Vue's `<Transition>` would apply.
 */
const undefinedClasses = [...typedClasses].filter((name) => {
  if (definedClasses.has(name)) return false;
  if (definedClasses.has(`${name}-enter-active`) && definedClasses.has(`${name}-enter-from`)) return false;
  return true;
});
if (undefinedClasses.length > 0) {
  console.error(`no-magic-values: ${undefinedClasses.length} class(es) used in markup but defined nowhere:`);
  for (const entry of undefinedClasses.sort()) console.error('  → .' + entry);
  process.exit(1);
}

if (problems.length > 0) {
  console.error(`no-magic-values: ${problems.length} problem(s) in ${checked} stylesheets`);
  for (const problem of problems) console.error('  ' + problem);
  process.exit(1);
}

console.log(
  `no-magic-values: ${checked} stylesheets clean — no colour, font stack, shadow, z-index or duration outside the tokens` +
    (tokensCss ? `; ${defined} token variables define every var(--mgr-*) in use` : '; token stylesheet not found, variable check skipped') +
    `; ${definedClasses.size} class names defined, ${typedClasses.size} typed in JSX and none missing`,
);
