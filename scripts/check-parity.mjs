/**
 * Parity gate: the React props are read from the TypeScript source, not from a
 * list somebody typed twice, and compared against the API of
 * `@ixaya/manager-ui-vue` (parity/vue-api.json, taken from its published
 * component registry).
 *
 * A Vue prop with no React prop is a hole. A React prop with no Vue prop has to
 * be a declared React idiom — `onChange`, `children`, `className`… — or it is a
 * second API growing in the dark.
 */
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const registry = JSON.parse(readFileSync(path.join(ROOT, 'parity/vue-api.json'), 'utf8'));

/** Props that exist on this side because React needs them, with the reason. */
const IDIOMS = [
  [/^on[A-Z]/, 'a Vue event `x` arrives as `onX`'],
  [/^default[A-Z]/, 'the uncontrolled spelling of a `v-model`'],
  [/^className$/, 'the React spelling of `class`'],
  [/^style$/, 'the React spelling of `style`'],
  [/^children$/, 'the default slot'],
  [/^header$/, 'the `header` slot'],
  [/^actions$/, 'the `actions` slot'],
  [/^footer$/, 'the `footer` slot'],
  [/^trigger$/, 'the `trigger` slot'],
  [/^prefixNode$/, 'a node instead of the `prefix` string'],
  [/^suffixNode$/, 'a node instead of the `suffix` string'],
  [/^renderCell$/, 'the `cell-<key>` scoped slot'],
  [/^ref$/, 'React 19 passes `ref` as a prop; Vue reaches the instance through `defineExpose`'],
];

const idiomOf = (name) => IDIOMS.find(([pattern]) => pattern.test(name))?.[1];

const files = readdirSync(path.join(ROOT, 'src/components')).map((file) => path.join(ROOT, 'src/components', file));
const program = ts.createProgram(files, {
  jsx: ts.JsxEmit.ReactJSX,
  strict: true,
  skipLibCheck: true,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  module: ts.ModuleKind.ESNext,
  target: ts.ScriptTarget.ES2022,
  noEmit: true,
  types: [],
});
const checker = program.getTypeChecker();

/**
 * The whole prop surface of `interface Mgr<X>Props` (own members plus whatever it
 * inherits from the React base type), and separately the members written in this
 * file — the inherited DOM attributes are not a second API, they are React.
 */
const surfaceOf = (sourceFile, interfaceName) => {
  const declaration = sourceFile.statements.find(
    (node) => ts.isInterfaceDeclaration(node) && node.name.text === interfaceName,
  );
  if (!declaration) return null;
  const type = checker.getTypeAtLocation(declaration);
  const all = new Set(checker.getPropertiesOfType(type).map((symbol) => symbol.getName()));
  const own = new Set(
    declaration.members
      .map((member) => (member.name && ts.isIdentifier(member.name) ? member.name.text : undefined))
      .filter((name) => name !== undefined),
  );
  return { all, own };
};

/**
 * `v-model` on the Vue side is `value` + `onChange` here. Two controls have a
 * better React word for the same state, and one modal-ish pair names it for what
 * it is: the mapping is declared, not hidden.
 */
const MODEL_MAP = {
  'MgrCheckbox.modelValue': 'checked',
  'MgrModal.modelValue': 'open',
  'MgrDrawer.modelValue': 'open',
  'MgrDataTable.search': 'search',
};

const modelTarget = (component, name) => MODEL_MAP[`${component}.${name}`] ?? (name === 'modelValue' ? 'value' : name);

let holes = 0;
let extras = 0;
let compared = 0;
const rows = [];

for (const component of registry.components) {
  const item = component;
  const sourceFile = program.getSourceFile(path.join(ROOT, 'src/components', `${item.name}.tsx`));
  if (!sourceFile) {
    console.error(`  MISSING COMPONENT: ${item.name} has no src/components/${item.name}.tsx`);
    holes += 1;
    continue;
  }
  const surface = surfaceOf(sourceFile, `${item.name}Props`);
  if (surface === null) {
    console.error(`  MISSING TYPE: ${item.name}.tsx does not export ${item.name}Props`);
    holes += 1;
    continue;
  }

  const vueProps = item.props.map((prop) => prop.name);
  const missing = vueProps.filter((name) => !surface.all.has(modelTarget(item.name, name)));
  for (const name of missing) {
    console.error(`  HOLE: ${item.name} is missing prop \`${modelTarget(item.name, name)}\` (the Vue package has \`${name}\`)`);
    holes += 1;
  }

  const vueTargets = new Set(vueProps.map((name) => modelTarget(item.name, name)));
  const extra = [...surface.own].filter((name) => !vueTargets.has(name) && !idiomOf(name));
  for (const name of extra) {
    console.error(`  EXTRA: ${item.name}.${name} is not in the Vue API and is not a declared React idiom`);
    extras += 1;
  }

  compared += vueProps.length;
  rows.push({ component: item.name, vue: vueProps.length, own: surface.own.size });
}

console.log(
  `check-parity: ${rows.length} components, ${compared} Vue props compared against parity/vue-api.json ` +
    `(${registry.source.package}@${registry.source.version}${registry.source.commit ? ` @ ${registry.source.commit}` : ''})`,
);
const withIdioms = rows.filter((row) => row.own > row.vue).length;
console.log(`check-parity: ${withIdioms} components carry React-only props (events, slots, uncontrolled forms)`);
if (holes || extras) {
  console.error(`check-parity: ${holes} hole(s), ${extras} undeclared extra prop(s)`);
  process.exit(1);
}
console.log('check-parity: ok — zero holes, zero undeclared props');
