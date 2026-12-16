import { act } from 'react';
import { describe, expect, it, vi } from 'vitest';
import {
  MgrBreadcrumbs,
  MgrButton,
  MgrCard,
  MgrDataTable,
  MgrDrawer,
  MgrMenu,
  MgrModuleCard,
  MgrModuleSlot,
  MgrPermissionGate,
  MgrSessionList,
  MgrSpinner,
  MgrTable,
  PermissionsProvider,
  type ManagerSession,
  type ModuleSlotEntry,
  type TableColumn,
} from '../src';
import { click, mount, query, queryAll } from './helpers';

const noop = () => undefined;

describe('MgrPermissionGate', () => {
  it('fails closed when nothing provided can()', () => {
    const { container } = mount(
      <MgrPermissionGate require="users.view">
        <MgrButton>Invite</MgrButton>
      </MgrPermissionGate>,
    );
    expect(container.textContent).toBe('');
  });

  it('names the permission it is missing when the fallback is a state', () => {
    const { container } = mount(
      <PermissionsProvider can={() => false}>
        <MgrPermissionGate require="users.view" fallback="state">
          <MgrButton>Invite</MgrButton>
        </MgrPermissionGate>
      </PermissionsProvider>,
    );
    expect(container.textContent).toContain('You do not have access');
    expect(container.textContent).toContain('Required permission: users.view');
    expect(container.textContent).not.toContain('Invite');
  });

  it('honours all and any', () => {
    const can = (permission: string) => permission === 'users.view';
    const all = mount(
      <PermissionsProvider can={can}>
        <MgrPermissionGate require={['users.view', 'users.create']} fallback="state">
          <p>allowed</p>
        </MgrPermissionGate>
      </PermissionsProvider>,
    );
    expect(all.container.textContent).toContain('Required permission: users.create');

    const any = mount(
      <PermissionsProvider can={can}>
        <MgrPermissionGate require={['users.view', 'users.create']} mode="any">
          <p>allowed</p>
        </MgrPermissionGate>
      </PermissionsProvider>,
    );
    expect(any.container.textContent).toBe('allowed');
  });
});

describe('MgrModuleSlot', () => {
  const entry = (id: string, label: string, order?: number): ModuleSlotEntry => ({
    id,
    label,
    module: 'demo',
    order,
  });

  it('sorts by order and then by label, and an entry without order lands last', () => {
    const registry = {
      slots: {
        'admin.nav.secondary': [entry('z', 'Zeta'), entry('b', 'Beta', 10), entry('a', 'Alpha', 10), entry('c', 'Charlie', 5)],
      },
    };
    const { container } = mount(<MgrModuleSlot slot="admin.nav.secondary" registry={registry} label="Secondary" />);
    expect(query(container, 'nav')?.getAttribute('aria-label')).toBe('Secondary');
    expect(queryAll(container, '.mgr-slot__link').map((link) => link.textContent?.trim())).toEqual([
      'Charlie',
      'Alpha',
      'Beta',
      'Zeta',
    ]);
  });

  it('renders nothing for an empty navigation slot and says so for an empty list', () => {
    const registry = { slots: {} };
    const nav = mount(<MgrModuleSlot slot="admin.nav.primary" registry={registry} />);
    expect(nav.container.innerHTML).toBe('');
    const list = mount(<MgrModuleSlot slot="admin.content.top" registry={registry} variant="list" emptyText="No widgets" />);
    expect(list.container.textContent).toContain('No widgets');
  });

  it('a disabled entry with a link is not a link', () => {
    const registry = {
      slots: { 'admin.content.top': [{ id: 'x', label: 'Locked', href: '/x', module: 'demo', disabled: true }] },
    };
    const { container } = mount(<MgrModuleSlot slot="admin.content.top" registry={registry} variant="list" />);
    expect(query(container, 'a')).toBeNull();
    expect(query(container, '.mgr-slot__link--disabled')?.getAttribute('aria-disabled')).toBe('true');
  });
});

describe('MgrModuleCard', () => {
  const base = {
    name: 'billing',
    contract: 1,
    title: 'Billing',
    description: 'Invoices.',
    license: 'MIT',
  };

  it('shows what the registry says, and why an invalid module is invalid', () => {
    const { container } = mount(
      <MgrModuleCard module={{ ...base, state: 'invalid', stateDetail: 'The manifest requires manager ^3.0.' }} />,
    );
    expect(container.textContent).toContain('invalid');
    expect(container.textContent).toContain('The manifest requires manager ^3.0.');
    expect(query(container, '.mgr-badge--danger')).not.toBeNull();
    expect(query(container, '.mgr-module__permission')?.textContent).toBe('No extra permission');
  });

  it('omits the version instead of printing an empty line when the module inherits it', () => {
    const { container } = mount(<MgrModuleCard module={{ ...base, state: 'enabled' }} />);
    const key = query(container, '.mgr-module__key')?.textContent ?? '';
    expect(key).toContain('contract 1');
    expect(key.includes('·  ·')).toBe(false);
  });

  it('asks to toggle with the next state, and only when the person may manage it', () => {
    const onToggle = vi.fn();
    const { container } = mount(<MgrModuleCard module={{ ...base, state: 'enabled' }} canManage onToggle={onToggle} />);
    click(queryAll(container, '.mgr-module__actions button')[1] ?? null);
    expect(onToggle).toHaveBeenCalledWith('billing', false);

    const readOnly = mount(<MgrModuleCard module={{ ...base, state: 'disabled' }} />);
    expect(readOnly.container.textContent).toContain('Read only');
  });
});

describe('MgrTable', () => {
  const columns: TableColumn[] = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'total', label: 'Total', numeric: true },
  ];
  const rows = [
    { id: 'r1', name: 'Ana', total: 30 },
    { id: 'r2', name: 'Luis', total: 10 },
    { id: 'r3', name: 'Marta', total: 20 },
  ];

  it('sorts and pages what it holds when total is omitted', () => {
    const { container } = mount(<MgrTable label="Customers" columns={columns} rows={rows} sort={{ key: 'total', direction: 'asc' }} pageSize={2} />);
    expect(queryAll(container, 'tbody .mgr-table__row')).toHaveLength(2);
    expect(queryAll(container, 'tbody .mgr-table__td')[0]?.textContent).toBe('Luis');
    expect(container.textContent).toContain('1–2 of 3 rows');
  });

  it('asks instead of sorting a page when total is set', () => {
    const onSortChange = vi.fn();
    const { container } = mount(
      <MgrTable columns={columns} rows={rows} total={420} sort={{ key: 'total', direction: 'asc' }} onSortChange={onSortChange} />,
    );
    expect(queryAll(container, 'tbody .mgr-table__row')[0]?.textContent).toContain('Ana');
    click(query(container, '.mgr-table__sort'));
    expect(onSortChange).toHaveBeenCalledWith({ key: 'name', direction: 'asc' });
  });

  it('marks the sorted column for a screen reader', () => {
    const { container } = mount(<MgrTable columns={columns} rows={rows} sort={{ key: 'name', direction: 'desc' }} />);
    const headers = queryAll(container, 'th');
    expect(headers[0]?.getAttribute('aria-sort')).toBe('descending');
    expect(headers[1]?.getAttribute('aria-sort')).toBeNull();
  });

  it('activates the row you are on with Enter, and walks with the arrows', () => {
    const onActivate = vi.fn();
    const { container } = mount(<MgrTable columns={columns} rows={rows} onActivate={onActivate} />);
    const bodyRows = queryAll<HTMLTableRowElement>(container, 'tbody .mgr-table__row');
    expect(bodyRows[0]?.tabIndex).toBe(0);
    act(() => {
      bodyRows[0]?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    });
    expect(document.activeElement).toBe(bodyRows[1]);
    act(() => {
      bodyRows[1]?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    });
    expect(onActivate).toHaveBeenCalledWith(rows[1]);
  });

  it('shows the state instead of rows when it has none', () => {
    const { container } = mount(<MgrTable columns={columns} rows={[]} state="loading" />);
    expect(query(container, '.mgr-state')).not.toBeNull();
    expect(container.textContent).toContain('Loading');
    expect(container.querySelector('.mgr-table__row')).toBeNull();
  });

  it('renders a cell from a function and falls back to the text otherwise', () => {
    const { container } = mount(
      <MgrTable
        columns={columns}
        rows={rows}
        renderCell={({ column, row }) =>
          column.key === 'name' ? <strong data-testid="cell">{`#${String(row.id)}`}</strong> : undefined
        }
      />,
    );
    expect(queryAll(container, '[data-testid=cell]').map((cell) => cell.textContent)).toEqual(['#r1', '#r2', '#r3']);
    expect(queryAll(container, 'tbody .mgr-table__td')[1]?.textContent).toBe('30');
  });
});

describe('MgrDataTable', () => {
  const columns: TableColumn[] = [{ key: 'name', label: 'Name' }];
  const result = { data: [{ id: 'r1', name: 'Ana' }], total: 4200, filtered: 12 };

  it('says how many of how many, and what the search was', () => {
    const { container } = mount(
      <MgrDataTable label="Customers" columns={columns} result={result} noun="customers" search="ana" />,
    );
    expect(query(container, '.mgr-data-table__summary')?.textContent).toBe('Showing 12 of 4,200 customers matching “ana”');
    expect(query(container, '.mgr-data-table__summary')?.getAttribute('role')).toBe('status');
  });

  it('counts the rows it holds when the API does not say how many matched', () => {
    const { container } = mount(<MgrDataTable label="Customers" columns={columns} result={{ data: result.data, total: 1 }} noun="customers" />);
    expect(query(container, '.mgr-data-table__summary')?.textContent).toBe('1 customers');
  });

  it('resets to the first page when the search changes', () => {
    const onPageChange = vi.fn();
    const onSearchChange = vi.fn();
    const { container } = mount(
      <MgrDataTable
        label="Customers"
        columns={columns}
        result={result}
        searchLabel="Search customers"
        onPageChange={onPageChange}
        onSearchChange={onSearchChange}
      />,
    );
    const input = query<HTMLInputElement>(container, 'input[type=search]');
    expect(input?.getAttribute('aria-label')).toBe('Search customers');
    act(() => {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
      setter?.call(input, 'ana');
      input?.dispatchEvent(new Event('input', { bubbles: true }));
    });
    expect(onSearchChange).toHaveBeenCalledWith('ana');
    expect(onPageChange).toHaveBeenCalledWith(1);
  });

  it('drops the search box when the screen does not want one', () => {
    const { container } = mount(<MgrDataTable label="Customers" columns={columns} result={result} searchable={false} />);
    expect(query(container, 'input[type=search]')).toBeNull();
    expect(query(container, '.mgr-data-table__head')).toBeNull();
  });
});

describe('MgrSessionList', () => {
  const sessions: ManagerSession[] = [
    { id: 's1', device: 'MacBook Pro', browser: 'Firefox', lastSeen: '2026-12-15T09:30:00Z', current: true },
    { id: 's2', device: 'Pixel 9', lastSeen: '2026-12-14T21:05:00Z' },
  ];

  it('never offers to revoke the session you are holding', () => {
    const onRevoke = vi.fn();
    const { container } = mount(<MgrSessionList sessions={sessions} onRevoke={onRevoke} />);
    const rows = queryAll(container, '.mgr-sessions__row');
    expect(rows).toHaveLength(2);
    expect(rows[0]?.textContent).toContain('Sign out to end this one');
    expect(rows[0]?.querySelector('button')).toBeNull();
    click(rows[1]?.querySelector('button') ?? null);
    expect(onRevoke).toHaveBeenCalledWith('s2');
  });

  it('names the device in the revoke button, so it is clear what is being ended', () => {
    const { container } = mount(<MgrSessionList sessions={sessions} />);
    expect(queryAll(container, 'button')[0]?.getAttribute('aria-label')).toBe('Revoke the session on Pixel 9');
  });

  it('shows the state when there is no list to show', () => {
    const { container } = mount(<MgrSessionList sessions={[]} state="loading" />);
    expect(container.textContent).toContain('Loading');
    const empty = mount(<MgrSessionList sessions={[]} />);
    expect(empty.container.textContent).toContain('Nothing here yet');
  });

  it('keeps a date it cannot parse instead of printing Invalid Date', () => {
    const { container } = mount(<MgrSessionList sessions={[{ id: 'x', device: 'Box', lastSeen: 'not a date' }]} />);
    expect(container.textContent).toContain('Last active not a date');
  });
});

describe('MgrMenu', () => {
  const items = [
    { id: 'edit', label: 'Edit' },
    { id: 'delete', label: 'Delete', danger: true, separatorBefore: true },
    { id: 'archive', label: 'Archive', disabled: true },
  ];

  it('opens with the keyboard, walks with the arrows, selects with Enter and closes on Escape', async () => {
    const onSelect = vi.fn();
    const { container } = mount(<MgrMenu items={items} label="Row actions" onSelect={onSelect} />);
    const trigger = query<HTMLButtonElement>(container, '.mgr-menu__trigger');
    expect(trigger?.getAttribute('aria-haspopup')).toBe('menu');
    act(() => {
      trigger?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    });
    expect(trigger?.getAttribute('aria-expanded')).toBe('true');
    // The menu focuses its first item after the list exists: one turn of the loop.
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 5));
    });
    const menuItems = queryAll<HTMLButtonElement>(container, '[role=menuitem]');
    expect(menuItems).toHaveLength(3);
    expect(menuItems[2]?.disabled).toBe(true);
    expect(queryAll(container, '[role=separator]')).toHaveLength(1);
    expect(document.activeElement).toBe(menuItems[0]);

    act(() => {
      menuItems[0]?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    });
    expect(document.activeElement).toBe(menuItems[1]);
    // Enter on a button is a click in a browser; jsdom ships no default action.
    click(menuItems[1] ?? null);
    expect(onSelect).toHaveBeenCalledWith('delete');
    expect(trigger?.getAttribute('aria-expanded')).toBe('false');

    act(() => {
      trigger?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    });
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 5));
    });
    // Escape is handled by the list, as it is in the Vue implementation: focus is inside it.
    act(() => {
      queryAll(container, '[role=menuitem]')[0]?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    });
    expect(trigger?.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(trigger);
  });

  it('closes on a click anywhere else', () => {
    const { container } = mount(<MgrMenu items={items} />);
    const trigger = query<HTMLButtonElement>(container, '.mgr-menu__trigger');
    click(trigger);
    expect(trigger?.getAttribute('aria-expanded')).toBe('true');
    act(() => {
      document.body.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    });
    expect(trigger?.getAttribute('aria-expanded')).toBe('false');
  });
});

describe('MgrDrawer', () => {
  it('is a dialog on the side it was asked for', () => {
    const onClose = vi.fn();
    mount(
      <MgrDrawer open side="start" title="Filters" onClose={onClose}>
        <p>Body</p>
      </MgrDrawer>,
    );
    const drawer = document.querySelector('.mgr-drawer');
    expect(drawer?.className).toContain('mgr-drawer--start');
    expect(document.querySelector('.mgr-drawer__panel')?.getAttribute('aria-modal')).toBe('true');
    click(document.querySelector('.mgr-drawer__close'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe('the small ones', () => {
  it('MgrBreadcrumbs marks the last crumb as the current page and links the rest', () => {
    const { container } = mount(
      <MgrBreadcrumbs items={[{ label: 'Modules', href: '/modules' }, { label: 'Billing' }]} />,
    );
    expect(queryAll(container, 'a')).toHaveLength(1);
    expect(query(container, '[aria-current=page]')?.textContent).toBe('Billing');
  });

  it('MgrCard draws a header only when it has something to say', () => {
    const bare = mount(<MgrCard>x</MgrCard>);
    expect(query(bare.container, '.mgr-card__header')).toBeNull();
    const withHeader = mount(
      <MgrCard title="Billing" footer={<span>footer</span>} actions={<MgrButton size="sm">Open</MgrButton>}>
        x
      </MgrCard>,
    );
    expect(withHeader.container.querySelector('.mgr-card__title')?.textContent).toBe('Billing');
    expect(withHeader.container.querySelector('.mgr-card__actions')).not.toBeNull();
    expect(withHeader.container.querySelector('.mgr-card__footer')).not.toBeNull();
  });

  it('MgrSpinner does not announce a second status inside a control', () => {
    const decorative = mount(<MgrSpinner decorative />);
    expect(query(decorative.container, '.mgr-spinner')?.getAttribute('role')).toBeNull();
    const status = mount(<MgrSpinner label="Loading invoices" />);
    expect(query(status.container, '.mgr-spinner')?.getAttribute('role')).toBe('status');
    expect(status.container.textContent).toBe('Loading invoices');
  });

  it('MgrButton and the system share one class vocabulary', () => {
    const { container } = mount(<MgrButton variant="ghost" size="sm" block iconOnly aria-label="Add" />);
    const classes = query(container, 'button')?.className.split(' ') ?? [];
    expect(classes).toEqual(expect.arrayContaining(['mgr-button', 'mgr-button--ghost', 'mgr-button--sm', 'mgr-button--block', 'mgr-button--icon']));
    expect(noop).toBeTypeOf('function');
  });
});
