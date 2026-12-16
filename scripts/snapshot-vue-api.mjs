/**
 * Snapshots the real API of `@ixaya/manager-ui-vue` — the props each component
 * declares in its `defineProps<…>()`, with their types and defaults — into
 * `parity/vue-api.json`.
 *
 * Why a snapshot: the parity gate has to run on every build, and a consumer (or a
 * CI job) does not have the Vue checkout. Why from the source and not from the
 * docs tables: the tables are curated prose and omit props the components really
 * have (`stickyHeader`, `searchLabel`…), so comparing against them would report
 * gaps that are not gaps and hide the ones that are.
 *
 *   node scripts/snapshot-vue-api.mjs --vue ../manager-ui-vue-src
 */
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const vueArg = args.indexOf('--vue');
const VUE = path.resolve(ROOT, vueArg === -1 ? '../manager-ui-vue-src' : args[vueArg + 1]);

const componentsDir = path.join(VUE, 'src/components');
if (!existsSync(componentsDir)) {
  console.error(`snapshot-vue-api: no src/components in ${VUE}`);
  process.exit(1);
}

/** The object literal that follows `withDefaults(defineProps<…>(), …)`. */
const defaultsOf = (text, fromIndex) => {
  const start = text.indexOf('{', fromIndex);
  if (start === -1) return '';
  let depth = 0;
  for (let index = start; index < text.length; index += 1) {
    if (text[index] === '{') depth += 1;
    else if (text[index] === '}') {
      depth -= 1;
      if (depth === 0) return text.slice(start + 1, index);
    }
  }
  return '';
};

/** `a: 1, b: 'x'` → { a: '1', b: "'x'" }, ignoring commas inside strings and brackets. */
const parseDefaults = (body) => {
  const out = {};
  let depth = 0;
  let quote = null;
  let current = '';
  const entries = [];
  for (const char of body) {
    if (quote) {
      current += char;
      if (char === quote) quote = null;
      continue;
    }
    if (char === "'" || char === '"' || char === '`') {
      quote = char;
      current += char;
      continue;
    }
    if ('([{'.includes(char)) depth += 1;
    if (')]}'.includes(char)) depth -= 1;
    if (char === ',' && depth === 0) {
      entries.push(current);
      current = '';
      continue;
    }
    current += char;
  }
  entries.push(current);
  for (const entry of entries) {
    const colon = entry.indexOf(':');
    if (colon === -1) continue;
    const name = entry.slice(0, colon).trim();
    if (!/^[A-Za-z_$][\w$]*$/.test(name)) continue;
    out[name] = entry.slice(colon + 1).trim().replace(/\s+/g, ' ');
  }
  return out;
};

const programFiles = [];
const parsed = [];

for (const file of readdirSync(componentsDir).filter((name) => name.startsWith('Mgr') && name.endsWith('.vue')).sort()) {
  const name = file.replace(/\.vue$/, '');
  const text = readFileSync(path.join(componentsDir, file), 'utf8');
  const propsMatch = /defineProps<\s*(\{[\s\S]*?\})\s*>\s*\(/.exec(text);
  if (!propsMatch) {
    console.error(`snapshot-vue-api: ${file} has no defineProps<{…}>()`);
    process.exit(1);
  }
  const typeLiteral = propsMatch[1];
  const defaultsIndex = propsMatch.index + propsMatch[0].length;
  const defaultsText = /^\s*\)\s*,\s*\{/.test(text.slice(defaultsIndex - 2))
    ? defaultsOf(text, propsMatch.index + propsMatch[0].length)
    : '';
  const model = /defineModel<([^>]*)>\(\s*(?:'([^']+)')?/.exec(text);
  const virtual = path.join(ROOT, 'parity', `.${name}.virtual.ts`);
  programFiles.push({
    name,
    virtual,
    typeLiteral,
    defaults: parseDefaults(defaultsText),
    model: model ? { type: (model[1] ?? '').trim() || 'unknown', prop: model[2] ?? 'modelValue' } : null,
  });
}

/* One in-memory program, so the types are read by the real TypeScript checker. */
const virtualDir = path.join(ROOT, 'parity');
for (const entry of programFiles) {
  writeFileSync(entry.virtual, `export type Props = ${entry.typeLiteral};\n`);
}

const program = ts.createProgram(
  programFiles.map((entry) => entry.virtual),
  {
    strict: true,
    skipLibCheck: true,
    noEmit: true,
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
  },
);
const checker = program.getTypeChecker();

const components = [];
for (const entry of programFiles) {
  const sourceFile = program.getSourceFile(entry.virtual);
  const alias = sourceFile.statements.find((node) => ts.isTypeAliasDeclaration(node));
  const type = checker.getTypeAtLocation(alias);
  const props = checker.getPropertiesOfType(type).map((symbol) => {
    const declaration = symbol.valueDeclaration ?? symbol.declarations?.[0];
    const optional =
      declaration !== undefined && ts.isPropertySignature(declaration) && declaration.questionToken !== undefined;
    const propType = checker.typeToString(checker.getTypeOfSymbolAtLocation(symbol, declaration ?? sourceFile));
    return {
      name: symbol.getName(),
      type: propType.replace(/\s+/g, ' '),
      optional,
      ...(entry.defaults[symbol.getName()] !== undefined ? { default: entry.defaults[symbol.getName()] } : {}),
    };
  });
  const modelProp = entry.model
    ? [{ name: entry.model.prop, type: entry.model.type, optional: true, fromModel: true }]
    : [];
  components.push({ name: entry.name, props: [...props, ...modelProp] });
}

const { version } = JSON.parse(readFileSync(path.join(VUE, 'package.json'), 'utf8'));
let commit = null;
try {
  commit = execFileSync('git', ['-C', VUE, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim();
} catch {
  commit = null;
}

const payload = {
  generatedBy: 'scripts/snapshot-vue-api.mjs',
  source: {
    package: '@ixaya/manager-ui-vue',
    version,
    commit,
    files: components.map((component) => `src/components/${component.name}.vue`).length,
    sha256: createHash('sha256')
      .update(readdirSync(componentsDir).filter((name) => name.endsWith('.vue')).sort().map((name) => readFileSync(path.join(componentsDir, name), 'utf8')).join('\n'))
      .digest('hex'),
  },
  components,
};

writeFileSync(path.join(ROOT, 'parity/vue-api.json'), `${JSON.stringify(payload, null, 2)}\n`);
for (const entry of programFiles) execFileSync('rm', ['-f', entry.virtual]);

console.log(
  `snapshot-vue-api: ${components.length} components, ${components.reduce((total, component) => total + component.props.length, 0)} props from ${VUE} (${version}${commit ? ` @ ${commit}` : ''})`,
);
