import { describe, expect, it } from 'vitest';
import type { ReactElement } from 'react';
import {
  MgrBadge,
  MgrBreadcrumbs,
  MgrButton,
  MgrCard,
  MgrCheckbox,
  MgrCombobox,
  MgrDataTable,
  MgrDrawer,
  MgrFormField,
  MgrInput,
  MgrLoginForm,
  MgrMenu,
  MgrModal,
  MgrModuleCard,
  MgrModuleSlot,
  MgrPagination,
  MgrPermissionGate,
  MgrRadio,
  MgrRadioGroup,
  MgrSelect,
  MgrSessionList,
  MgrSpinner,
  MgrState,
  MgrTable,
  MgrTabs,
  MgrTextarea,
  MgrUpload,
  PermissionsProvider,
  type ManagerSession,
  type ModuleManifest,
  type RestError,
  type TableColumn,
} from '../src';
import { mount, violations } from './helpers';

const moduleManifest: ModuleManifest = {
  name: 'billing',
  contract: 1,
  title: 'Billing',
  description: 'Invoices, credit notes and the ledger.',
  license: 'MIT',
  provides: { 'billing.invoice': ['invoices'] },
  state: 'enabled',
  permission: 'billing.view',
};

const sessions: ManagerSession[] = [
  { id: 's1', device: 'MacBook Pro', browser: 'Firefox 133', os: 'macOS 15', ip: '192.0.2.7', lastSeen: '2026-12-15T09:30:00Z', current: true },
  { id: 's2', device: 'Pixel 9', browser: 'Chrome 131', os: 'Android 15', lastSeen: '2026-12-14T21:05:00Z' },
];

const columns: TableColumn[] = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'total', label: 'Total', numeric: true },
];
const rows = [
  { id: 'r1', name: 'Ana Beltrán', total: 1200 },
  { id: 'r2', name: 'Luis Ferrer', total: 340 },
];

const envelope: RestError = {
  status: 1,
  message: 'The invoice was already voided.',
  httpStatus: 409,
  error: { class: 'ConflictException', severity: 'warning' },
};

const cases: Array<[string, ReactElement]> = [
  ['MgrBadge', <MgrBadge tone="success" dot>Succeeded</MgrBadge>],
  ['MgrBreadcrumbs', <MgrBreadcrumbs items={[{ label: 'Modules', href: '/modules' }, { label: 'Billing' }]} />],
  ['MgrButton', <MgrButton onClick={() => undefined}>Save changes</MgrButton>],
  ['MgrCard', <MgrCard title="Billing" subtitle="Last 30 days" actions={<MgrButton size="sm">Open</MgrButton>} footer={<span>Footer</span>}><p>Body</p></MgrCard>],
  ['MgrCheckbox', <MgrCheckbox defaultChecked>Keep me signed in</MgrCheckbox>],
  [
    'MgrCombobox',
    <MgrFormField label="Customer">
      <MgrCombobox options={[{ value: 'a', label: 'Ana Beltrán', hint: 'ana@example.com' }, { value: 'b', label: 'Luis Ferrer' }]} />
    </MgrFormField>,
  ],
  ['MgrDataTable', <MgrDataTable label="Customers" columns={columns} result={{ data: rows, total: 42, filtered: 2 }} noun="customers" />],
  ['MgrDrawer', <MgrDrawer open title="Filters" description="Narrow the list." footer={<MgrButton>Apply</MgrButton>}><p>Body</p></MgrDrawer>],
  ['MgrFormField', <MgrFormField label="Email" hint="The one you sign in with" required><MgrInput type="email" /></MgrFormField>],
  ['MgrInput', <MgrInput aria-label="Amount" numeric prefix="$" suffix="MXN" defaultValue={1200} />],
  ['MgrLoginForm', <MgrLoginForm />],
  ['MgrMenu', <MgrMenu items={[{ id: 'edit', label: 'Edit' }, { id: 'delete', label: 'Delete', danger: true, separatorBefore: true }]} />],
  ['MgrModal', <MgrModal open title="Void invoice" description="This cannot be undone." footer={<MgrButton variant="danger">Void</MgrButton>}><p>Body</p></MgrModal>],
  ['MgrModuleCard', <MgrModuleCard module={moduleManifest} canManage />],
  ['MgrModuleSlot', <MgrModuleSlot slot="admin.nav.secondary" registry={{ slots: { 'admin.nav.secondary': [{ id: 'billing', label: 'Billing', href: '/billing', module: 'billing', badge: 3 }] } }} />],
  ['MgrPagination', <MgrPagination page={3} pageSize={25} total={420} />],
  [
    'MgrPermissionGate',
    <PermissionsProvider can={() => true}>
      <MgrPermissionGate require="users.view" fallback="state"><MgrButton>Invite</MgrButton></MgrPermissionGate>
    </PermissionsProvider>,
  ],
  [
    'MgrRadioGroup',
    <MgrRadioGroup legend="Billing cycle" defaultValue="monthly">
      <MgrRadio value="monthly">Monthly</MgrRadio>
      <MgrRadio value="yearly">Yearly</MgrRadio>
    </MgrRadioGroup>,
  ],
  ['MgrSelect', <MgrFormField label="Plan"><MgrSelect placeholder="Choose a plan" defaultValue="pro"><option value="pro">Pro</option><option value="team">Team</option></MgrSelect></MgrFormField>],
  ['MgrSessionList', <MgrSessionList sessions={sessions} />],
  ['MgrSpinner', <MgrSpinner label="Loading invoices" />],
  ['MgrState', <MgrState variant="error" error={envelope} />],
  ['MgrTable', <MgrTable label="Customers" columns={columns} rows={rows} />],
  ['MgrTabs', <MgrTabs tabs={[{ id: 'open', label: 'Open', badge: 4 }, { id: 'void', label: 'Void', disabled: true }]} defaultValue="open"><p>Open invoices</p></MgrTabs>],
  ['MgrTextarea', <MgrFormField label="Note"><MgrTextarea maxlength={140} defaultValue="Thanks" /></MgrFormField>],
  ['MgrUpload', <MgrUpload accept=".pdf" hint="PDF, up to 10 MB" />],
];

describe('accessibility — one axe run per component', () => {
  for (const [name, element] of cases) {
    it(`${name} has no axe violations`, async () => {
      const { container } = mount(element);
      expect(await violations(container)).toEqual([]);
    });
  }
});

describe('accessibility — the four states carry their role', () => {
  const variants = [
    ['empty', 'Nothing here yet'],
    ['loading', 'Loading'],
    ['error', 'This did not load'],
    ['forbidden', 'You do not have access'],
  ] as const;

  for (const [variant, title] of variants) {
    it(`MgrState ${variant} says the same words as the Vue implementation`, async () => {
      const { container } = mount(<MgrState variant={variant} />);
      expect(container.textContent).toContain(title);
      expect(await violations(container)).toEqual([]);
    });
  }

  it('error renders the envelope message and the diagnostic, never [object Object]', () => {
    const { container } = mount(<MgrState variant="error" error={envelope} />);
    expect(container.textContent).toContain('The invoice was already voided.');
    expect(container.textContent).toContain('ConflictException · HTTP 409');
    expect(container.textContent).not.toContain('[object Object]');
  });

  it('a suppressed 5xx with no diagnostics still reads as a sentence', () => {
    const { container } = mount(<MgrState variant="error" error={{ status: 0, message: 'An unexpected error occurred.' }} />);
    expect(container.textContent).toContain('An unexpected error occurred.');
  });
});
