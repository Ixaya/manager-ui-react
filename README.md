# @ixaya/manager-ui-react

The interface of **Ixaya Manager**, for React 19.

This is the same design language as [`@ixaya/manager-ui-vue`](https://manager-ui-vue.pages.dev): the same component
names, the same props, the same defaults, the same words in the four states, the same tokens, and **the same
stylesheet, rule for rule**. A developer who moves from one stack to the other does not learn a second design system.

- Gallery, live: **https://manager-ui-react.pages.dev** (also `/vue/` — the Vue gallery, and `#/parity`, which measures
  both implementations side by side)
- Reference: `docs/api-manager-ui-react.md` (generated from the Vue components' own `defineProps`) and
  `docs/build-weights.md` (measured, per component)
- No UI dependencies. React 19 + TypeScript + Vite. MIT.

```bash
npm install @ixaya/manager-ui-react @ixaya/manager-design-tokens react react-dom
```

```tsx
import '@ixaya/manager-design-tokens/css';   // the tokens: colour, type, space, motion
import '@ixaya/manager-ui-react/css';        // the components

import { MgrButton, MgrFormField, MgrInput } from '@ixaya/manager-ui-react';

<MgrFormField label="Customer name" hint="As it appears on the invoice." required>
  <MgrInput value={name} onChange={setName} placeholder="Beltrán & Co." />
</MgrFormField>
```

Everything is importable per component — `@ixaya/manager-ui-react/components/MgrButton` — so a host that uses one
control does not download twenty-seven.

## Parity with the Vue implementation

The gate is a script, not a promise: `npm run check:parity` reads the `Mgr*Props` types out of this package's
TypeScript source, compares them with `parity/vue-api.json` — a snapshot of what `@ixaya/manager-ui-vue@0.1.0`
(`d32bb8a`) declares in its own `defineProps<…>()` — and **fails the build** on a missing prop or on a prop that is
not a declared React idiom. Today: **27 components, 174 Vue props, zero holes.**

| `@ixaya/manager-ui-vue` | `@ixaya/manager-ui-react` | State |
| --- | --- | --- |
| `MgrBadge` | `MgrBadge` | ✅ parity |
| `MgrBreadcrumbs` | `MgrBreadcrumbs` | ✅ parity |
| `MgrButton` | `MgrButton` | ✅ parity |
| `MgrCard` | `MgrCard` | ✅ parity |
| `MgrCheckbox` | `MgrCheckbox` | ✅ parity (`modelValue` → `checked`) |
| `MgrCombobox` | `MgrCombobox` | ✅ parity; `defineExpose({ focus })` → `ref.focus()` |
| `MgrDataTable` | `MgrDataTable` | ✅ parity (`data/total/filtered`) |
| `MgrDrawer` | `MgrDrawer` | ✅ parity (`modelValue` → `open`) |
| `MgrFormField` | `MgrFormField` | ✅ parity |
| `MgrInput` | `MgrInput` | ✅ parity |
| `MgrLoginForm` | `MgrLoginForm` | ✅ parity |
| `MgrMenu` | `MgrMenu` | ✅ parity |
| `MgrModal` | `MgrModal` | ✅ parity (`modelValue` → `open`) |
| `MgrModuleCard` | `MgrModuleCard` | ✅ parity |
| `MgrModuleSlot` | `MgrModuleSlot` | ✅ parity |
| `MgrPagination` | `MgrPagination` | ✅ parity |
| `MgrPermissionGate` | `MgrPermissionGate` | ✅ parity |
| `MgrRadio` | `MgrRadio` | ✅ parity |
| `MgrRadioGroup` | `MgrRadioGroup` | ✅ parity |
| `MgrSelect` | `MgrSelect` | ✅ parity |
| `MgrSessionList` | `MgrSessionList` | ✅ parity |
| `MgrSpinner` | `MgrSpinner` | ✅ parity |
| `MgrState` | `MgrState` | ✅ parity (four variants, same words) |
| `MgrTable` | `MgrTable` | ✅ parity |
| `MgrTabs` | `MgrTabs` | ✅ parity |
| `MgrTextarea` | `MgrTextarea` | ✅ parity |
| `MgrUpload` | `MgrUpload` | ✅ parity |

**Zero gaps. Nothing is declared missing**, because nothing is: the twenty-seven components of the Vue package exist
here with the same API.

### How a Vue idiom arrives in React

| Vue | React | Why |
| --- | --- | --- |
| `v-model` / `modelValue` | `value` + `onChange` | The same state, in the idiom of each framework. `MgrCheckbox` uses `checked`, `MgrModal`/`MgrDrawer` use `open`. |
| `update:page`, `update:sort`, `update:search` | `onPageChange`, `onSortChange`, `onSearchChange` | Every Vue event `x` becomes `onX`. |
| `emit('activate', row)` | `onActivate={(row) => …}` | |
| `<slot />` | `children` | |
| `<slot name="footer" />` | `footer` | A node, not a fragment. Same for `header`, `actions`, `trigger`. |
| `<slot name="prefix">` | `prefix` (string) or `prefixNode` | |
| `<slot name="cell-total" :row>` | `renderCell={({ column, row, value }) => …}` | Return `undefined` for the default text. `columns[i].render` is not used: the Vue registry documents this mapping. |
| `<slot :active>` in `MgrTabs` | `children` as a function: `{(active) => …}` | |
| `defineExpose({ focus })` | `forwardRef` + `useImperativeHandle` | Only `MgrCombobox` exposes it. |
| `providePermissions({ can })` | `<PermissionsProvider can={…}>` | `usePermissionsGate()` keeps its name. |
| `v-model` optional | controlled **or** uncontrolled: omit `value` and pass `defaultValue` | Same ergonomics as Vue's optional model. |

Props keep the **Vue spelling** even where React spells the attribute differently: `maxlength`, `readonly`,
`autocomplete`. The components map them to `maxLength`, `readOnly`, `autoComplete` on the DOM, so the API does not
change and React still gets its attributes.

## What is shared, and what is not

The **stylesheet is the same file**. `src/styles/components.css` is generated by `scripts/sync-shared-styles.mjs` from
the Vue package's authored `<style>` blocks plus its `styles/parts.css`, and the script refuses to write it unless the
result is the Vue bundle's rule set, rule for rule (`311` rules, compared as a set after removing `[data-v-…]`
attributes and keyframe hashes). The generated file is pinned by sha256 in `src/styles/provenance.json`, so a hand edit
fails `npm run check:styles`.

The **tokens are the same package**: `@ixaya/manager-design-tokens`, as a peer dependency. No colour, radius, duration or
breakpoint is written by hand here — `check:styles` fails on a colour literal, and on a `var(--mgr-…)` the token package
does not define (88 used, 121 defined).

### Differences that are declared, not hidden

1. **`styles/parts.css` is included here, and it is missing from the Vue tarball.** The Vue package's `./css` export
   points at `dist/ixaya-ui.css`, which contains the scoped component styles only: `grep -c mgr-control` on it returns
   `0`. Its published gallery aliases the CSS entry to `parts.css`, so the demos look right while a consumer installing
   the package gets an unstyled `<textarea>` and unstyled labels, hints and errors. This package ships those rules,
   because the components render those classes. **Reported to the Vue package** — the stylesheet is the same, the
   packaging is not.
2. **No enter/leave transitions.** The Vue modals, drawers and menus are wrapped in `<Transition>`. Here the panels
   appear immediately: no animation is the reduced-motion behaviour by construction, and there is no transition library
   in the dependency tree. The CSS classes for those transitions are still in the stylesheet.
3. **The table's rows are reachable with the keyboard.** The Vue implementation starts every row at `tabindex="-1"`, so
   no row can be focused with Tab. Here the roving tabindex puts the first row at `0` and the arrow keys walk from
   there — same markup, same `:focus-visible` ring.
4. **Ids** are sanitised (`mgr-r0` instead of React's `«r0»`, Vue's `v-0`): React's own ids contain characters that are
   legal in HTML and hostile in `document.querySelector`.
5. **Portals instead of Teleport** for the modal and the drawer. Same place in the DOM (`document.body`).

## What the build refuses to ship

`npm run build` runs the guards first, and any of them fails the build:

| Guard | What it proves |
| --- | --- |
| `check:styles` | the stylesheet is the generated one (sha256), no colour literal, every `var(--mgr-…)` exists in the tokens package, every `mgr-*` class a component renders has a rule |
| `check:parity` | 27 components / 174 Vue props: zero holes, zero undeclared props |
| `build-types` | the declarations the package advertises are the components' own types |
| `report-build` | the weight of every component, measured (raw and gzip) |
| `report-api` | the API document is generated from the same snapshot the parity gate uses |

## Tests

```bash
npm test        # 94 tests
npm run verify  # guards + tests + typecheck + build + gallery build
```

- **31 axe runs**, one per component plus the four variants under `MgrState`, in jsdom (`color-contrast` off: jsdom does
  not lay anything out — contrast is measured in the tokens package's build and again in a real browser, over the
  gallery, where the run reports **0 violations in light and dark**).
- 59 behaviour tests: the field wiring (`label for` → control id, `aria-describedby` joining hint and error), the login
  validation and the credentials it emits, the focus trap and focus return of the modal, the permission gate failing
  closed, local versus server paging in the table, the combobox keyboard model, the upload naming the file it rejects.
- 3 class-vocabulary tests: every class a rendered variant produces exists in the stylesheet.

## Weight (measured)

`npm run build` → `docs/build-weights.md`. Summary: **27 components, 62.53 kB raw / 24.22 kB gzip**, plus 7 shared
chunks (3.64 kB) and the stylesheet (48.02 kB raw, 5.33 kB gzip — the 311 rules of the design language). The heaviest
component is `MgrCombobox` at 6.21 kB / 2.09 kB gzip; the lightest is `MgrSpinner` at 1.13 kB / 0.58 kB gzip.

## Two implementations, one appearance

The gallery has a `#/parity` page that renders the same form with both packages, side by side, and reads the computed
style of fifteen elements in both documents: **154 of 154 compared properties are identical** — colour, background,
border, radius, font family, size and weight, height and padding — in light and in dark.

`evidence/` in the handoff carries the screenshots of both forms at 1440 (light and dark) and 375.

## What is deliberately not here

SSR and Next.js, React Native, and business components (a customer table, a module form). Those belong to the module
that owns the data. Icons: the system ships the few glyphs its own components need. A toast system: `MgrMenu` and
`MgrState` cover the cases that matter.

## Development

```bash
npm install --legacy-peer-deps   # the tokens are a peer dependency, published on GitHub, not on npm yet
./scripts/link-tokens.sh ../manager-design-tokens   # or unpack the tokens package by hand
npm run sync:styles -- --vue ../manager-ui-vue-src  # regenerate the shared stylesheet from the Vue checkout
node scripts/snapshot-vue-api.mjs --vue ../manager-ui-vue-src  # refresh parity/vue-api.json
npm run gallery:vue -- --from ../manager-ui-vue-src/gallery/dist  # the Vue gallery, for #/parity
```

License: MIT.
