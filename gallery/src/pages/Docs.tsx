import { Demo } from '../demo';

/**
 * The docs page: install, use, and what the build refuses to ship. It is written
 * for a developer who has the Vue package today and needs the React one — so it
 * leads with the three lines that change and the table that says nothing else does.
 */
export function DocsPage() {
  return (
    <div className="page">
      <section className="demo" id="install">
        <h2 className="demo__title">Install</h2>
        <div className="prose">
          <p>
            Two packages, no UI dependency. React 19 and the tokens; nothing else is added to your tree.
          </p>
          <pre tabIndex={0}>
            <code>{`npm install @ixaya/manager-ui-react @ixaya/manager-design-tokens react react-dom`}</code>
          </pre>
          <p>The tokens are their own package and their own release. A host that already themes them should not get a second copy of the variables.</p>
          <pre tabIndex={0}>
            <code>{`import '@ixaya/manager-design-tokens/css';   // colour, type, space, motion
import '@ixaya/manager-design-tokens';       // cssVariables(), applyTheme()
import '@ixaya/manager-ui-react/css';        // the components
import { MgrButton, MgrState } from '@ixaya/manager-ui-react';`}</code>
          </pre>
          <p>
            Until the npm registry has the tokens, install them from the repository:{' '}
            <code>npm install github:Ixaya/manager-design-tokens</code>.
          </p>
        </div>
      </section>

      <section className="demo" id="from-vue">
        <h2 className="demo__title">Coming from the Vue package</h2>
        <div className="prose">
          <p>
            Three things change, and only three: <code>v-model</code> becomes <code>value</code> +{' '}
            <code>onChange</code>, slots become props, and the imports come from the React package.
          </p>
          <pre tabIndex={0}>
            <code>{`// Vue
<MgrTable :columns="columns" :rows="rows" @update:sort="onSort" />

// React
<MgrTable columns={columns} rows={rows} onSortChange={onSort} />

// Vue
<MgrFormField label="Country"><MgrSelect v-model="country">…</MgrSelect></MgrFormField>

// React
<MgrFormField label="Country"><MgrSelect value={country} onChange={setCountry}>…</MgrSelect></MgrFormField>`}</code>
          </pre>
          <p>
            A slot becomes the prop of the same name: <code>#footer</code> → <code>footer</code>,{' '}
            <code>#actions</code> → <code>actions</code>, <code>#trigger</code> → <code>trigger</code>. A table cell
            slot becomes <code>columns[i].render</code>. The full table, component by component, is in{' '}
            <a href="./docs/paridad.md">docs/paridad.md</a> and on the <a href="#/manager">Manager</a> page of this
            gallery.
          </p>
        </div>
      </section>

      <section className="demo" id="permissions">
        <h2 className="demo__title">Wire the permissions once</h2>
        <div className="prose">
          <p>
            <code>PermissionsProvider</code> is the React form of the Vue package's <code>providePermissions()</code>.
            Register the framework's <code>can()</code> at the root of the admin and every <code>MgrPermissionGate</code>{' '}
            below reads from it. With nothing providing <code>can()</code>, a gate hides its content: it fails closed,
            because a control shown by accident is a 403 one click later.
          </p>
          <pre tabIndex={0}>
            <code>{`<PermissionsProvider can={(p) => session.permissions.includes(p)}>
  <MgrPermissionGate require="billing.view" fallback="state">
    <InvoicesScreen />
  </MgrPermissionGate>
</PermissionsProvider>`}</code>
          </pre>
        </div>
      </section>

      <section className="demo" id="list-screen">
        <h2 className="demo__title">A list screen, in ten lines</h2>
        <div className="prose">
          <p>
            <code>MgrDataTable</code> is already wired to the shape the API returns, <code>{'{ data, total, filtered }'}</code>.
            Paging and sorting are the server's: pass <code>total</code> and answer <code>onPageChange</code> /{' '}
            <code>onSortChange</code>. The component never sorts one page and calls it sorting.
          </p>
          <pre tabIndex={0}>
            <code>{`const [page, setPage] = useState(1);
const [sort, setSort] = useState<SortState | null>(null);
const [search, setSearch] = useState('');

<MgrDataTable
  label="Customers" noun="customers"
  columns={columns} result={result}
  search={search} onSearchChange={setSearch}
  page={page} onPageChange={setPage}
  sort={sort} onSortChange={setSort}
  state={query.isLoading ? 'loading' : query.isError ? 'error' : 'ready'}
/>`}</code>
          </pre>
        </div>
      </section>

      <section className="demo" id="guards">
        <h2 className="demo__title">What the build refuses to ship</h2>
        <div className="prose">
          <ul>
            <li>
              <strong>A colour typed by hand.</strong> <code>check-no-magic-values</code> fails on any hex, <code>rgb()</code>{' '}
              or <code>oklch()</code> in the library or in this gallery.
            </li>
            <li>
              <strong>A variable the tokens do not define.</strong> The same script reads the token stylesheet and names
              every <code>var(--mgr-*)</code> that does not exist.
            </li>
            <li>
              <strong>A class nobody styles.</strong> Every <code>mgr-*</code> class the JSX types has to exist in a
              stylesheet.
            </li>
            <li>
              <strong>A prop that drifts from the contract.</strong> <code>check-docs-coverage</code> and{' '}
              <code>report-parity</code> compare <code>src/registry.json</code> with the interfaces in the components, and
              fail if a documented prop is missing or an undeclared one is undocumented.
            </li>
            <li>
              <strong>An accessibility regression.</strong> One axe test per component, 27 of them, in{' '}
              <code>tests/a11y.test.tsx</code>.
            </li>
          </ul>
          <p>
            <code>npm run verify</code> runs the guards, the 90 tests, the typecheck, the library build (with its weight
            report) and this gallery.
          </p>
        </div>
      </section>

      <Demo id="weights" title="What each component costs" component="" detail="Measured from the build, not guessed: npm run build writes docs/pesos.md from the files in dist/." wide>
        <p className="demo__detail">
          The full table lives in <a href="./docs/pesos.md">docs/pesos.md</a>. Every component is its own entry point, so
          a screen that only needs a table does not ship a combobox.
        </p>
      </Demo>
    </div>
  );
}
