#!/usr/bin/env bash
# Consumer proof: a project that installs the packed tarballs and type-checks against them.
#
# It answers what package.json advertises and nothing had verified: does
# `import { MgrButton } from '@ixaya/manager-ui-react'` resolve its types, and are the props
# actually enforced? The second run asserts that a wrong variant is a compile error, so a
# declaration that resolved to `any` would fail this script instead of passing it.
#
# This is also the parity proof from the consumer's side: the file below is written with the
# Vue prop names (`autocomplete`, `readonly`, `maxlength`), which is the whole point of the
# design system existing twice.
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
consumer="${CONSUMER_DIR:-$root/.consumer-check}"
tokens_dir="${TOKENS_DIR:-}"

if [ -z "$tokens_dir" ]; then
  for candidate in "$root/../manager-design-tokens" \
                   "/workspace/hermes/profiles/design-lead/assets/t_e9b0c46b/manager-design-tokens"; do
    if [ -f "$candidate/package.json" ]; then tokens_dir="$candidate"; break; fi
  done
fi
if [ -z "$tokens_dir" ] || [ ! -f "$tokens_dir/package.json" ]; then
  echo "check-consumer-types: no @ixaya/manager-design-tokens checkout found; set TOKENS_DIR" >&2
  exit 1
fi

rm -rf "$consumer"
mkdir -p "$consumer"
cd "$consumer"

echo "== packing =="
ui_tgz="$(cd "$root" && npm pack --silent --pack-destination "$consumer")"
tk_tgz="$(cd "$tokens_dir" && npm pack --silent --pack-destination "$consumer")"
echo "ui: $ui_tgz"
echo "tokens: $tk_tgz"

cat > package.json <<'JSON'
{ "name": "consumer-check", "private": true, "type": "module" }
JSON

npm install --silent --no-audit --no-fund "./$ui_tgz" "./$tk_tgz" \
  react@19 react-dom@19 typescript@5.9 @types/react@19 >/dev/null

for target in ok bad; do
  cat > "tsconfig.$target.json" <<JSON
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true,
    "types": []
  },
  "include": ["$target.tsx"]
}
JSON
done

cat > ok.tsx <<'TSX'
import {
  MgrButton,
  MgrState,
  MgrDataTable,
  MgrPermissionGate,
  MgrModuleSlot,
  MgrInput,
  MgrTextarea,
  MgrLoginForm,
} from '@ixaya/manager-ui-react';
import type { RestError, ManagerListResponse, TableColumn } from '@ixaya/manager-ui-react';

const error: RestError = { status: 1, message: 'The session expired.', httpStatus: 401 };
const columns: TableColumn[] = [{ key: 'name', label: 'Name', sortable: true }];
const result: ManagerListResponse<{ name: string }> = {
  data: [{ name: 'Ada' }],
  total: 214,
  filtered: 8,
};

export const a = (
  <MgrButton variant="primary" size="lg" disabled>
    Save
  </MgrButton>
);
export const b = <MgrState variant="forbidden" permission="users.read" />;
export const c = <MgrState variant="error" error={error} />;
export const d = (
  <MgrPermissionGate require="users.read" fallback="state">
    <p>ok</p>
  </MgrPermissionGate>
);
export const e = <MgrModuleSlot slot="admin.nav.secondary" registry={{ slots: {} }} />;
export const f = <MgrDataTable label="Modules" result={result} columns={columns} />;

// The Vue spelling of these four props, in a consumer, has to compile — that is the
// contract: a developer who moves from the Vue package does not rename anything.
export const g = <MgrInput autocomplete="email" readonly value="ada@example.com" />;
export const h = <MgrTextarea readonly maxlength={280} value="nothing yet" />;

// A login form wired the way a Manager screen wires it.
export const i = <MgrLoginForm onSubmit={() => undefined} />;

export { result };
TSX

cat > bad.tsx <<'TSX'
import { MgrButton, MgrState, MgrDataTable } from '@ixaya/manager-ui-react';

// Each line must be a compile error, and the directive above it is what proves it: if a
// declaration degrades to `any`, that directive becomes unused and tsc fails here.

// @ts-expect-error — `purple` is not a ButtonVariant
const badButton = <MgrButton variant="purple">Save</MgrButton>;
// @ts-expect-error — `oops` is not a StateVariant
const badState = <MgrState variant="oops" />;
// @ts-expect-error — total is a number on ManagerListResponse
const badTotal = <MgrDataTable label="Modules" result={{ data: [], total: 'many', filtered: 0 }} columns={[]} />;
// @ts-expect-error — a table column needs a label
const badColumn = <MgrDataTable label="Modules" result={{ data: [], total: 0, filtered: 0 }} columns={[{ key: 'name' }]} />;
// @ts-expect-error — a table without an accessible name is not in the system
const noLabel = <MgrDataTable result={{ data: [], total: 0, filtered: 0 }} columns={[]} />;

export { badButton, badState, badTotal, badColumn, noLabel };
TSX

echo "== typecheck: valid usage must pass =="
npx tsc -p tsconfig.ok.json && echo "ok.tsx: types resolve against the packed tarball, strict, no errors"

echo "== typecheck: wrong variants must be rejected =="
# Each error below is expected and suppressed by an @ts-expect-error directive, so a correct
# run exits 0. If a declaration degraded to `any`, the directive would be unused and tsc
# would fail with TS2578 — which is how this file detects a props contract that stopped working.
if ! npx tsc -p tsconfig.bad.json > bad.log 2>&1; then
  echo "FAIL: the expected compile errors did not all happen (a prop type stopped being enforced):"
  grep -E "error TS" bad.log | sed 's/^/  /'
  exit 1
fi
echo "bad.tsx: every wrong variant, wrong total, missing column label and missing table name was a compile error"
