import { useState, type ReactNode } from 'react';
import {
  MgrBadge,
  MgrButton,
  MgrCard,
  MgrDataTable,
  MgrLoginForm,
  MgrModuleCard,
  MgrModuleSlot,
  MgrPermissionGate,
  MgrSessionList,
  MgrState,
  PermissionsProvider,
  type ManagerSession,
  type ModuleManifest,
  type ModuleRegistry,
  type TableColumn,
} from '@ixaya/manager-ui-react';
import { Contents, Label, Section } from '../ui';

const registry: ModuleRegistry = {
  slots: {
    'admin.nav.secondary': [
      { id: 'billing.invoices', label: 'Invoices', href: '#invoices', module: 'billing', order: 10, badge: 4 },
      { id: 'billing.credit', label: 'Credit notes', href: '#credit', module: 'billing', order: 20 },
      { id: 'users', label: 'People', href: '#people', module: 'users', order: 5 },
      { id: 'reports', label: 'Reports', module: 'reports', order: 30, disabled: true },
    ],
    'admin.content.top': [
      { id: 'notice', label: 'Two invoices are waiting for approval', module: 'billing', order: 1 },
    ],
  },
};

const modules: ModuleManifest[] = [
  {
    name: 'billing',
    contract: 1,
    title: 'Billing',
    description: 'Invoices, credit notes and the ledger. Provides the invoice port two other modules listen to.',
    license: 'MIT',
    provides: { 'billing.invoice': ['invoices', 'credit-notes'] },
    state: 'enabled',
    permission: 'billing.view',
  },
  {
    name: 'users',
    contract: 1,
    version: '2.4.1',
    title: 'Users and groups',
    description: 'Who is in the account and what each person can do.',
    license: 'MIT',
    state: 'disabled',
  },
  {
    name: 'surveys',
    contract: 1,
    version: '0.3.0',
    title: 'Surveys',
    description: 'Sends a satisfaction survey after an invoice is paid.',
    license: 'Apache-2.0',
    state: 'invalid',
    stateDetail: 'The manifest requires manager ^3.0 and this installation is 2.5.',
  },
  {
    name: 'reports',
    contract: 1,
    title: 'Reports',
    description: 'The monthly close, exported.',
    license: 'MIT',
    state: 'unchecked',
  },
];

const columns: TableColumn[] = [
  { key: 'number', label: 'Invoice', sortable: true },
  { key: 'customer', label: 'Customer' },
  { key: 'due', label: 'Due' },
  { key: 'total', label: 'Total', numeric: true, sortable: true },
];
const rows = [
  { id: 'i1', number: 'INV-1042', customer: 'Atlas Logistics', due: '2026-12-20', total: 18400 },
  { id: 'i2', number: 'INV-1041', customer: 'Beltrán & Co.', due: '2026-12-18', total: 3200 },
  { id: 'i3', number: 'INV-1040', customer: 'Cobalt Studio', due: '2026-12-11', total: 0 },
];

const sessions: ManagerSession[] = [
  {
    id: 's1',
    device: 'MacBook Pro',
    browser: 'Firefox 133',
    os: 'macOS 15',
    ip: '192.0.2.7',
    location: 'Madrid',
    lastSeen: '2026-12-16T08:12:00Z',
    current: true,
  },
  { id: 's2', device: 'Pixel 9', browser: 'Chrome 131', os: 'Android 15', ip: '192.0.2.44', location: 'Ciudad de México', lastSeen: '2026-12-15T21:40:00Z' },
];

const contents = [
  { id: 'MgrModuleSlot', label: 'MgrModuleSlot' },
  { id: 'MgrPermissionGate', label: 'MgrPermissionGate' },
  { id: 'MgrState', label: 'MgrState' },
  { id: 'MgrDataTable', label: 'MgrDataTable' },
  { id: 'MgrModuleCard', label: 'MgrModuleCard' },
  { id: 'MgrSessionList', label: 'MgrSessionList' },
  { id: 'MgrLoginForm', label: 'MgrLoginForm' },
  { id: 'screen', label: 'A module screen, assembled' },
];

export function Manager(): ReactNode {
  const [can, setCan] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);
  const [sort, setSort] = useState<{ key: string; direction: 'asc' | 'desc' } | null>({ key: 'total', direction: 'desc' });
  const [revoking, setRevoking] = useState<string | null>(null);
  const [listState, setListState] = useState<'ready' | 'loading' | 'error'>('ready');
  const [picked, setPicked] = useState('nothing yet');

  return (
    <div className="page" id="top">
      <h1 className="section__title">Manager layer</h1>
      <p className="page__intro">
        The concepts that only exist in Manager: the modules registry, <span className="mono">can()</span>, the REST error
        envelope, the list shape and the auth endpoint. Same names, same props and same words as the Vue implementation.
      </p>
      <Contents items={contents} />

      <Section name="MgrModuleSlot">
        <div className="grid-2">
          <div className="stack">
            <Label>variant="nav" — one entry per module, ordered by order then label</Label>
            <MgrModuleSlot slot="admin.nav.secondary" registry={registry} label="Modules" onSelect={setPicked} />
          </div>
          <div className="stack">
            <Label>variant="list" — what a content slot holds</Label>
            <MgrModuleSlot slot="admin.content.top" registry={registry} variant="list" emptyText="No module adds anything here." />
          </div>
        </div>
        <Label>Selected: {picked}</Label>
      </Section>

      <Section name="MgrPermissionGate">
        <div className="row">
          <MgrButton variant={can ? 'secondary' : 'primary'} onClick={() => setCan(!can)}>
            {can ? 'Take the permission away' : 'Give the permission back'}
          </MgrButton>
          <span className="mono">can(&quot;billing.void&quot;) → {String(can)}</span>
        </div>
        <div className="grid-2">
          <div className="stack">
            <Label>fallback="hide" — a control you cannot use is noise</Label>
            <PermissionsProvider can={(permission) => can && permission === 'billing.void'}>
              <MgrPermissionGate require="billing.void">
                <MgrButton variant="danger" size="sm">
                  Void invoice
                </MgrButton>
              </MgrPermissionGate>
            </PermissionsProvider>
          </div>
          <div className="stack">
            <Label>fallback="state" — a region says which permission is missing</Label>
            <PermissionsProvider can={(permission) => can && permission === 'billing.void'}>
              <MgrPermissionGate require="billing.void" fallback="state">
                <MgrCard title="Voided invoices">The list would be here.</MgrCard>
              </MgrPermissionGate>
            </PermissionsProvider>
          </div>
        </div>
      </Section>

      <Section name="MgrState">
        <div className="row">
          <MgrButton size="sm" variant="ghost" onClick={() => setListState('loading')}>
            Simulate load
          </MgrButton>
          <MgrButton size="sm" variant="ghost" onClick={() => setListState('error')}>
            Simulate failure
          </MgrButton>
          <MgrButton size="sm" variant="ghost" onClick={() => setListState('ready')}>
            Back to ready
          </MgrButton>
        </div>
        <div className="grid-2">
          <MgrState variant={listState === 'error' ? 'error' : 'empty'} error={listState === 'error' ? { status: 1, message: 'The invoices could not be read.', httpStatus: 500, error: { heading: 'Database is not reachable' } } : null} />
          <MgrState variant="loading" dense />
          <MgrState variant="forbidden" permission="billing.view" dense />
        </div>
      </Section>

      <Section name="MgrDataTable">
        <MgrDataTable
          label="Invoices"
          noun="invoices"
          columns={columns}
          result={{ data: rows, total: 1240, filtered: 3 }}
          page={page}
          pageSize={pageSize}
          sort={sort}
          state={listState}
          onPageChange={setPage}
          onPageSizeChange={setPageSize}
          onSortChange={setSort}
          onSearchChange={() => setPage(1)}
          onStateAction={() => setListState('ready')}
        />
      </Section>

      <Section name="MgrModuleCard">
        <div className="grid-2">
          {modules.map((module) => (
            <MgrModuleCard
              key={module.name}
              module={module}
              canManage={can}
              busy={busy === module.name}
              onToggle={(name) => {
                setBusy(name);
                window.setTimeout(() => setBusy(null), 900);
              }}
              onOpen={setPicked}
            />
          ))}
        </div>
      </Section>

      <Section name="MgrSessionList">
        <MgrSessionList
          sessions={sessions}
          revoking={revoking}
          onRevoke={(id) => {
            setRevoking(id);
            window.setTimeout(() => setRevoking(null), 900);
          }}
        />
      </Section>

      <Section name="MgrLoginForm">
        <div className="grid-2">
          <MgrLoginForm onSubmit={() => setPicked('submitted')} />
          <div className="stack">
            <MgrLoginForm
              title="Sign in"
              notice="Your session expired. Sign in again to keep working."
              error={{ status: 1, message: 'The password is not correct.', httpStatus: 401 }}
              ssoProviders={[{ id: 'google', label: 'Google' }]}
              passkeyEnabled
            />
          </div>
        </div>
      </Section>

      <section className="section" id="screen">
        <h2 className="section__title">A module screen, assembled</h2>
        <p className="section__intent">
          The closing criterion from the Vue package, in React: a slot in the navigation, a permission boundary, a list
          wired to the API shape, and the four states. Nothing here is a mock of the components — it is the components.
        </p>
        <div className="demo">
          <div className="grid-2">
            <MgrCard title="Navigation" subtitle="What the registry declares for this slot">
              <MgrModuleSlot slot="admin.nav.secondary" registry={registry} label="Modules, assembled" onSelect={setPicked} />
            </MgrCard>
            <MgrCard title="Billing" subtitle="billing.view required" actions={<MgrBadge tone="info" dot>Live</MgrBadge>}>
              <PermissionsProvider can={() => can}>
                <MgrPermissionGate require="billing.view" fallback="state">
                  <MgrDataTable
                    label="Invoices, assembled"
                    noun="invoices"
                    columns={columns}
                    result={{ data: rows, total: 1240, filtered: 3 }}
                    page={page}
                    pageSize={pageSize}
                    sort={sort}
                    onPageChange={setPage}
                    onPageSizeChange={setPageSize}
                    onSortChange={setSort}
                  />
                </MgrPermissionGate>
              </PermissionsProvider>
            </MgrCard>
          </div>
        </div>
      </section>
    </div>
  );
}
