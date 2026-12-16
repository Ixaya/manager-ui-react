import { describe, expect, it } from 'vitest';
import { fireEvent, render } from '@testing-library/react';
import type { ReactNode } from 'react';
import { axeViolations } from './axe';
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
  type ModuleManifest,
  type ModuleRegistry,
  type TableColumn,
} from '../src';

/**
 * One test per component, each mounting it in a state where its markup matters —
 * the open listbox, the open dialog, the filled table — and running axe over the
 * result. 27 components, 27 tests: a component that has no test here is a
 * component nobody has checked.
 */
const COLUMNS: TableColumn[] = [
  { key: 'name', label: 'Customer', sortable: true },
  { key: 'total', label: 'Total', numeric: true, align: 'end' },
];

const ROWS = [
  { id: 1, name: 'Alkimia', total: 1200 },
  { id: 2, name: 'Ridivi', total: 980 },
];

const MODULE: ModuleManifest = {
  name: 'billing',
  contract: 1,
  title: 'Billing',
  description: 'Invoices, credit notes and the dunning run.',
  license: 'MIT',
  state: 'enabled',
  permission: 'billing.view',
  provides: { 'invoice.sink': ['pdf', 'cfdi'] },
};

const REGISTRY: ModuleRegistry = {
  slots: {
    'admin.nav.primary': [
      { id: 'customers', label: 'Customers', href: '/customers', module: 'crm', order: 10 },
      { id: 'billing', label: 'Billing', href: '/billing', module: 'billing', order: 20, badge: 3 },
    ],
  },
};

function check(node: ReactNode): Promise<number> {
  render(<>{node}</>);
  return axeViolations(document.body).then((violations) => violations.length);
}

describe('a11y · substrate', () => {
  it('MgrBadge', async () => {
    expect(await check(<MgrBadge tone="success" dot>Paid</MgrBadge>)).toBe(0);
  });

  it('MgrBreadcrumbs', async () => {
    expect(
      await check(<MgrBreadcrumbs items={[{ label: 'Customers', href: '/customers' }, { label: 'Alkimia' }]} />),
    ).toBe(0);
  });

  it('MgrButton', async () => {
    expect(await check(<MgrButton loading>Saving</MgrButton>)).toBe(0);
  });

  it('MgrButton · icon only', async () => {
    expect(
      await check(
        <MgrButton variant="secondary" iconOnly aria-label="Edit customer">
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
            <path d="M3 13h2.5L13 5.5 10.5 3 3 10.5z" fill="none" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </MgrButton>,
      ),
    ).toBe(0);
  });

  it('MgrCard', async () => {
    expect(
      await check(
        <MgrCard title="Customer" subtitle="Alkimia" actions={<MgrButton size="sm">Edit</MgrButton>}>
          <p>Body</p>
        </MgrCard>,
      ),
    ).toBe(0);
  });

  it('MgrCheckbox', async () => {
    expect(await check(<MgrCheckbox checked>Send a copy</MgrCheckbox>)).toBe(0);
  });

  it('MgrCheckbox · indeterminate', async () => {
    expect(await check(<MgrCheckbox indeterminate>Some selected</MgrCheckbox>)).toBe(0);
  });

  it('MgrCombobox · closed', async () => {
    expect(
      await check(
        <MgrFormField label="Owner" hint="Who answers when they call.">
          <MgrCombobox options={[{ value: 1, label: 'Atlas' }]} placeholder="Find a customer" />
        </MgrFormField>,
      ),
    ).toBe(0);
  });

  it('MgrCombobox · open with a filtered list', async () => {
    const { container, getByRole } = render(
      <MgrFormField label="Owner">
        <MgrCombobox
          options={[
            { value: 1, label: 'Atlas Logistics', hint: 'atlas.example' },
            { value: 2, label: 'Beltrán & Co.' },
            { value: 4, label: 'Delta Foods', disabled: true },
          ]}
        />
      </MgrFormField>,
    );
    const input = getByRole('combobox');
    fireEvent.mouseDown(input);
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    expect(await axeViolations(container.parentElement ?? document.body)).toEqual([]);
  });

  it('MgrDataTable', async () => {
    expect(
      await check(
        <MgrDataTable
          label="Customers"
          noun="customers"
          columns={COLUMNS}
          result={{ data: ROWS, total: 2, filtered: 1 }}
          search="alk"
        />,
      ),
    ).toBe(0);
  });

  it('MgrDrawer · open', async () => {
    expect(
      await check(
        <MgrDrawer open title="Filters" description="Narrow the list." footer={<MgrButton size="sm">Apply</MgrButton>}>
          <p>Body</p>
        </MgrDrawer>,
      ),
    ).toBe(0);
  });

  it('MgrFormField · with a hint and an error', async () => {
    expect(
      await check(
        <MgrFormField label="Billing address" required hint="Only for invoices." error="Enter an address with an @.">
          <MgrInput value="atlas" />
        </MgrFormField>,
      ),
    ).toBe(0);
  });

  it('MgrInput · prefix and suffix', async () => {
    expect(
      await check(
        <MgrFormField label="Monthly amount">
          <MgrInput numeric prefix="$" suffix="MXN" value="1200" />
        </MgrFormField>,
      ),
    ).toBe(0);
  });

  it('MgrLoginForm', async () => {
    expect(
      await check(<MgrLoginForm notice="Your session expired. Sign in again." ssoProviders={[{ id: 'google', label: 'Google' }]} />),
    ).toBe(0);
  });

  it('MgrLoginForm · with a REST error', async () => {
    expect(await check(<MgrLoginForm error={{ status: 1, message: 'That password does not match.', httpStatus: 401 }} />)).toBe(0);
  });

  it('MgrMenu · closed', async () => {
    expect(await check(<MgrMenu label="Actions" items={[{ id: 'edit', label: 'Edit' }]} />)).toBe(0);
  });

  it('MgrMenu · open', async () => {
    const { container, getByRole } = render(
      <MgrMenu
        label="Actions"
        items={[
          { id: 'edit', label: 'Edit' },
          { id: 'duplicate', label: 'Duplicate', disabled: true },
          { id: 'delete', label: 'Delete', danger: true, separatorBefore: true },
        ]}
      />,
    );
    fireEvent.click(getByRole('button', { name: /Actions/ }));
    expect(await axeViolations(container.parentElement ?? document.body)).toEqual([]);
  });

  it('MgrModal · open', async () => {
    expect(
      await check(
        <MgrModal open title="Delete customer" description="This cannot be undone." footer={<MgrButton size="sm">Delete</MgrButton>}>
          <p>Body</p>
        </MgrModal>,
      ),
    ).toBe(0);
  });

  it('MgrModuleCard', async () => {
    expect(await check(<MgrModuleCard module={MODULE} canManage />)).toBe(0);
  });

  it('MgrModuleSlot', async () => {
    expect(await check(<MgrModuleSlot slot="admin.nav.primary" registry={REGISTRY} label="Main" />)).toBe(0);
  });

  it('MgrPagination', async () => {
    expect(await check(<MgrPagination page={3} pageSize={25} total={400} />)).toBe(0);
  });

  it('MgrPermissionGate · state fallback', async () => {
    expect(
      await check(
        <PermissionsProvider can={() => false}>
          <MgrPermissionGate require="users.view" fallback="state">
            <p>Secret</p>
          </MgrPermissionGate>
        </PermissionsProvider>,
      ),
    ).toBe(0);
  });

  it('MgrRadioGroup', async () => {
    expect(
      await check(
        <MgrRadioGroup legend="Billing period" hint="Change it whenever you like." value="monthly">
          <MgrRadio value="monthly">Monthly</MgrRadio>
          <MgrRadio value="yearly">Yearly, two months free</MgrRadio>
        </MgrRadioGroup>,
      ),
    ).toBe(0);
  });

  it('MgrSelect', async () => {
    expect(
      await check(
        <MgrFormField label="Country">
          <MgrSelect placeholder="Choose one" value="mx">
            <option value="mx">Mexico</option>
            <option value="us">United States</option>
          </MgrSelect>
        </MgrFormField>,
      ),
    ).toBe(0);
  });

  it('MgrSessionList', async () => {
    expect(
      await check(
        <MgrSessionList
          sessions={[
            { id: 'a', device: 'MacBook Pro', browser: 'Safari', os: 'macOS', ip: '10.0.0.4', lastSeen: '2026-12-01T09:30:00Z', current: true },
            { id: 'b', device: 'iPhone 15', browser: 'Safari', os: 'iOS', lastSeen: '2026-11-28T18:00:00Z' },
          ]}
          locale="en-GB"
        />,
      ),
    ).toBe(0);
  });

  it('MgrSpinner', async () => {
    expect(await check(<MgrSpinner label="Loading customers" />)).toBe(0);
  });

  it('MgrState · error envelope', async () => {
    expect(
      await check(<MgrState variant="error" error={{ status: 1, message: 'The list did not load.', httpStatus: 500, error: { class: 'PDOException' } }} />),
    ).toBe(0);
  });

  it('MgrTable', async () => {
    expect(await check(<MgrTable label="Customers" columns={COLUMNS} rows={ROWS} total={2} />)).toBe(0);
  });

  it('MgrTabs', async () => {
    expect(
      await check(
        <MgrTabs
          label="Settings"
          value="general"
          tabs={[
            { id: 'general', label: 'General' },
            { id: 'members', label: 'Members', badge: 4 },
            { id: 'billing', label: 'Billing', disabled: true },
          ]}
        >
          <p>General settings</p>
        </MgrTabs>,
      ),
    ).toBe(0);
  });

  it('MgrTextarea', async () => {
    expect(
      await check(
        <MgrFormField label="Internal note">
          <MgrTextarea value="Call before 10." maxlength={280} rows={3} />
        </MgrFormField>,
      ),
    ).toBe(0);
  });

  it('MgrUpload', async () => {
    expect(
      await check(
        <MgrFormField label="Contract" hint="PDF, up to 5 MB.">
          <MgrUpload accept=".pdf,application/pdf" maxSizeMb={5} hint="PDF, up to 5 MB each" />
        </MgrFormField>,
      ),
    ).toBe(0);
  });
});
