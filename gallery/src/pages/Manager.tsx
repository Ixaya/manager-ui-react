import { useState } from 'react';
import {
  MgrButton,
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
import { Demo } from '../demo';

const REGISTRY: ModuleRegistry = {
  slots: {
    'admin.nav.primary': [
      { id: 'customers', label: 'Customers', href: '#/manager/module-slot', module: 'crm', order: 10 },
      { id: 'billing', label: 'Billing', href: '#/manager/module-slot', module: 'billing', order: 20, badge: 3 },
      { id: 'reports', label: 'Reports', href: '#/manager/module-slot', module: 'reports', order: 30, disabled: true },
    ],
  },
};

const MODULES: ModuleManifest[] = [
  {
    name: 'billing',
    contract: 1,
    title: 'Billing',
    description: 'Invoices, credit notes and the dunning run. Talks to the CFDI stamping port.',
    license: 'MIT',
    state: 'enabled',
    permission: 'billing.view',
    provides: { 'invoice.sink': ['pdf', 'cfdi'] },
  },
  {
    name: 'inventory',
    contract: 1,
    version: '0.4.2',
    title: 'Inventory',
    description: 'Stock per warehouse, with reservations held for the checkout.',
    license: 'Apache-2.0',
    state: 'unchecked',
  },
  {
    name: 'loyalty',
    contract: 2,
    title: 'Loyalty',
    description: 'Points, tiers and the redemption rules.',
    license: 'MIT',
    state: 'invalid',
    stateDetail: 'Declares contract 2; this Manager speaks contract 1.',
  },
];

const SESSIONS: ManagerSession[] = [
  {
    id: 'now',
    device: 'MacBook Pro',
    browser: 'Safari 18',
    os: 'macOS 15',
    ip: '192.0.2.14',
    location: 'Madrid, ES',
    lastSeen: '2026-12-16T08:12:00Z',
    current: true,
  },
  {
    id: 'phone',
    device: 'iPhone 15',
    browser: 'Safari',
    os: 'iOS 18',
    ip: '192.0.2.51',
    location: 'Madrid, ES',
    lastSeen: '2026-12-14T19:04:00Z',
  },
  {
    id: 'desk',
    device: 'ThinkPad X1',
    browser: 'Firefox 133',
    os: 'Windows 11',
    ip: '198.51.100.7',
    location: 'Monterrey, MX',
    lastSeen: '2026-12-02T11:40:00Z',
  },
];

const COLUMNS: TableColumn[] = [
  { key: 'name', label: 'Customer', sortable: true },
  { key: 'city', label: 'City' },
  { key: 'total', label: 'Billed', numeric: true, align: 'end', sortable: true },
];

const ROWS = [
  { id: 1, name: 'Alkimia', city: 'Monterrey', total: 12400 },
  { id: 2, name: 'Ridivi', city: 'Madrid', total: 3980 },
  { id: 3, name: 'Cobalt Studio', city: 'Austin', total: 1120 },
  { id: 4, name: 'Farol Energy', city: 'Sevilla', total: 7700 },
];

export function ManagerPage() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [revoking, setRevoking] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<{ status: 1; message: string; httpStatus: number } | null>(null);
  const [submitted, setSubmitted] = useState('');

  const narrowed = ROWS.filter((row) => row.name.toLowerCase().includes(search.trim().toLowerCase()));

  return (
    <PermissionsProvider can={(permission) => permission === 'billing.view' || permission === 'users.view'}>
      <Demo
        id="module-slot"
        title="Module slot"
        component="MgrModuleSlot"
        detail="The template names a slot and gets whatever the active modules put there. Sorted by order, ties broken on the label, unordered entries last."
        wide
      >
        <MgrModuleSlot slot="admin.nav.primary" registry={REGISTRY} label="Main navigation" />
      </Demo>

      <Demo
        id="permission-gate"
        title="Permission gate"
        component="MgrPermissionGate"
        detail="This page provides can(): billing.view is held, users.delete is not. A gate with nothing providing can() hides its content — it fails closed."
        wide
      >
        <MgrPermissionGate require="billing.view">
          <p className="demo__detail">Visible: you hold billing.view.</p>
        </MgrPermissionGate>
        <MgrPermissionGate require="users.delete" fallback="state" dense>
          <p className="demo__detail">Never rendered.</p>
        </MgrPermissionGate>
        <MgrPermissionGate require="users.delete">
          <button type="button">Delete user</button>
        </MgrPermissionGate>
      </Demo>

      <Demo id="state" title="States in Manager" component="MgrState" detail="The same four words a Manager screen shows when it has nothing, is waiting, failed, or cannot." wide>
        <div className="grid-2">
          <MgrState variant="forbidden" permission="users.view" dense />
          <MgrState variant="error" error={{ status: 0, message: 'An unexpected error occurred.' }} dense />
        </div>
      </Demo>

      <Demo
        id="data-table"
        title="List screen"
        component="MgrDataTable"
        detail="Wired to the shape the API returns: total ignores the search, filtered counts what it matched, and the header says so in words."
        wide
      >
        <MgrDataTable
          label="Customers"
          noun="customers"
          columns={COLUMNS}
          result={{ data: narrowed, total: ROWS.length, filtered: narrowed.length }}
          search={search}
          onSearchChange={setSearch}
          page={page}
          pageSize={25}
          onPageChange={setPage}
          actions={
            <MgrButton size="sm" variant="secondary">
              Export
            </MgrButton>
          }
        />
      </Demo>

      <Demo id="module-card" title="Module card" component="MgrModuleCard" detail="Shows what the registry says, not what the manifest claims. An invalid module says why." wide>
        <div className="grid-2">
          {MODULES.map((entry) => (
            <MgrModuleCard
              key={entry.name}
              module={entry}
              canManage
              busy={busy === entry.name}
              onToggle={(name) => {
                setBusy(name);
                setTimeout(() => setBusy(null), 700);
              }}
            />
          ))}
          <MgrModuleCard module={{ ...MODULES[0]!, name: 'reports', title: 'Reports' }} />
        </div>
      </Demo>

      <Demo
        id="session-list"
        title="Sessions"
        component="MgrSessionList"
        detail="The session this browser is holding is never revocable from here, and every revocation names its device before it is pressed."
        wide
      >
        <MgrSessionList
          sessions={SESSIONS}
          revoking={revoking}
          locale="en-GB"
          onRevoke={(id) => {
            setRevoking(id);
            setTimeout(() => setRevoking(null), 900);
          }}
        />
      </Demo>

      <Demo id="login-form" title="Sign in" component="MgrLoginForm" detail="Validates once someone tries; renders the API's REST envelope as it arrived; never shows a success story.">
        <MgrLoginForm
          loading={loading}
          error={error}
          ssoProviders={[{ id: 'google', label: 'Google' }]}
          onSubmit={(credentials) => {
            setLoading(true);
            setError(null);
            setTimeout(() => {
              setLoading(false);
              if (credentials.password === 'demo') {
                setSubmitted(`Signed in as ${credentials.email}`);
              } else {
                setError({ status: 1, message: 'That password does not match.', httpStatus: 401 });
              }
            }, 700);
          }}
        />
        <p className="demo__detail">{submitted || 'Use any address and the password “demo”.'}</p>
      </Demo>
    </PermissionsProvider>
  );
}
