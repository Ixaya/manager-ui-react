import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import {
  MgrLoginForm,
  MgrModuleCard,
  MgrModuleSlot,
  MgrPermissionGate,
  MgrSessionList,
  PermissionsProvider,
  type ModuleManifest,
  type ModuleRegistry,
} from '../src';

/**
 * The Manager layer: the six components that exist because Ixaya Manager exists.
 * These are the tests that make the React package usable for a Manager screen and
 * not just a box of atoms — the parity the owner asked for.
 */
const MODULE: ModuleManifest = {
  name: 'billing',
  contract: 1,
  title: 'Billing',
  description: 'Invoices, credit notes and the dunning run.',
  license: 'MIT',
  state: 'enabled',
  permission: 'billing.view',
};

describe('MgrPermissionGate', () => {
  it('fails closed when nothing provided can()', () => {
    render(
      <MgrPermissionGate require="users.view">
        <button type="button">Delete user</button>
      </MgrPermissionGate>,
    );
    expect(screen.queryByRole('button', { name: 'Delete user' })).toBeNull();
  });

  it('shows the content when the permission is held', () => {
    render(
      <PermissionsProvider can={(permission) => permission === 'users.view'}>
        <MgrPermissionGate require="users.view">
          <button type="button">Delete user</button>
        </MgrPermissionGate>
      </PermissionsProvider>,
    );
    expect(screen.getByRole('button', { name: 'Delete user' })).toBeTruthy();
  });

  it('names the missing permission instead of leaving a blank region', () => {
    render(
      <PermissionsProvider can={() => false}>
        <MgrPermissionGate require={['users.view', 'users.edit']} fallback="state">
          <p>Secret</p>
        </MgrPermissionGate>
      </PermissionsProvider>,
    );
    expect(screen.getByText('You do not have access')).toBeTruthy();
    expect(screen.getByText('users.view, users.edit')).toBeTruthy();
  });

  it('accepts any of several permissions when asked', () => {
    render(
      <PermissionsProvider can={(permission) => permission === 'billing.view'}>
        <MgrPermissionGate require={['users.view', 'billing.view']} mode="any">
          <p>Content</p>
        </MgrPermissionGate>
      </PermissionsProvider>,
    );
    expect(screen.getByText('Content')).toBeTruthy();
  });
});

describe('MgrModuleSlot', () => {
  const REGISTRY: ModuleRegistry = {
    slots: {
      'admin.nav.primary': [
        { id: 'zeta', label: 'Zeta', href: '/zeta', module: 'z', order: 10 },
        { id: 'alpha', label: 'Alpha', href: '/alpha', module: 'a', order: 10 },
        { id: 'first', label: 'First', href: '/first', module: 'f', order: 1 },
        { id: 'loose', label: 'Loose', module: 'l' },
      ],
    },
  };

  it('sorts by order, breaks ties on the label, and lands unordered entries last', () => {
    render(<MgrModuleSlot slot="admin.nav.primary" registry={REGISTRY} label="Main" />);
    const labels = screen.getAllByRole('link').map((link) => link.textContent);
    expect(labels).toEqual(['First', 'Alpha', 'Zeta']);
    const loose = screen.getByRole('button', { name: 'Loose' });
    expect(loose).toBeTruthy();
  });

  it('names the navigation landmark so two slots on a page are distinguishable', () => {
    render(<MgrModuleSlot slot="admin.nav.primary" registry={REGISTRY} label="Main" />);
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeTruthy();
  });

  it('renders nothing for an empty nav, and says it is empty for a list', () => {
    const { container: nav } = render(<MgrModuleSlot slot="admin.nav.primary" registry={{ slots: {} }} />);
    expect(nav.innerHTML).toBe('');
    render(<MgrModuleSlot slot="admin.content.top" registry={{ slots: {} }} variant="list" emptyText="No modules here yet" />);
    expect(screen.getByText('No modules here yet')).toBeTruthy();
  });

  it('reports which entry was chosen', () => {
    const onSelect = vi.fn();
    render(<MgrModuleSlot slot="admin.nav.primary" registry={REGISTRY} onSelect={onSelect} />);
    fireEvent.click(screen.getByRole('button', { name: 'Loose' }));
    expect(onSelect).toHaveBeenCalledWith('loose');
  });
});

describe('MgrModuleCard', () => {
  it('shows what the registry says, and toggles from it', () => {
    const onToggle = vi.fn();
    render(<MgrModuleCard module={MODULE} canManage onToggle={onToggle} />);
    expect(screen.getByText('enabled')).toBeTruthy();
    expect(screen.getByText('Needs')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Disable' }));
    expect(onToggle).toHaveBeenCalledWith('billing', false);
  });

  it('says why a module is invalid and refuses to open it', () => {
    render(<MgrModuleCard module={{ ...MODULE, state: 'invalid', stateDetail: 'Migration 0004 did not run.' }} canManage />);
    expect(screen.getByText('Migration 0004 did not run.')).toBeTruthy();
    expect((screen.getByRole('button', { name: 'Open' }) as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByRole('button', { name: 'Enable' })).toBeTruthy();
  });

  it('is honest about read-only access', () => {
    render(<MgrModuleCard module={MODULE} />);
    expect(screen.getByText('Read only: you cannot change module state.')).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Enable|Disable/ })).toBeNull();
  });

  it('omits the version a first-party module inherits', () => {
    const { container } = render(<MgrModuleCard module={MODULE} />);
    expect(container.querySelector('.mgr-module__key')?.textContent).toBe('billing·contract 1·MIT');
  });
});

describe('MgrSessionList', () => {
  const SESSIONS = [
    { id: 'a', device: 'MacBook Pro', browser: 'Safari', os: 'macOS', lastSeen: '2026-12-01T09:30:00Z', current: true },
    { id: 'b', device: 'iPhone 15', browser: 'Safari', os: 'iOS', lastSeen: '2026-11-28T18:00:00Z' },
  ];

  it('never offers to revoke the session you are holding', () => {
    render(<MgrSessionList sessions={SESSIONS} locale="en-GB" />);
    expect(screen.getByText('This device')).toBeTruthy();
    expect(screen.getByText('Sign out to end this one')).toBeTruthy();
    const revoke = screen.getAllByRole('button', { name: /Revoke/ });
    expect(revoke).toHaveLength(1);
    expect(revoke[0]?.getAttribute('aria-label')).toBe('Revoke the session on iPhone 15');
  });

  it('says which device it is about before it is pressed', () => {
    const onRevoke = vi.fn();
    render(<MgrSessionList sessions={SESSIONS} onRevoke={onRevoke} locale="en-GB" />);
    fireEvent.click(screen.getByRole('button', { name: 'Revoke the session on iPhone 15' }));
    expect(onRevoke).toHaveBeenCalledWith('b');
  });

  it('turns an empty list into the empty state, and reports the loading state', () => {
    render(<MgrSessionList sessions={[]} />);
    expect(screen.getByText('Nothing here yet')).toBeTruthy();
    render(<MgrSessionList sessions={SESSIONS} state="loading" />);
    expect(screen.getAllByText('Loading').length).toBeGreaterThan(0);
  });

  it('is read only when the person cannot revoke', () => {
    render(<MgrSessionList sessions={SESSIONS} canRevoke={false} />);
    expect(screen.getByText('Read only')).toBeTruthy();
    expect(screen.queryByRole('button', { name: /Revoke/ })).toBeNull();
  });
});

describe('MgrLoginForm', () => {
  it('does not nag before the first attempt, then says what is wrong', () => {
    render(<MgrLoginForm />);
    expect(screen.queryAllByRole('alert')).toHaveLength(0);
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(screen.getByText('Enter the email address you use for Manager.')).toBeTruthy();
    expect(screen.getByText('Enter your password.')).toBeTruthy();
  });

  it('rejects an address without an @', () => {
    const onSubmit = vi.fn();
    render(<MgrLoginForm onSubmit={onSubmit} />);
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'atlas' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secret' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(screen.getByText('That address has no @: check it and try again.')).toBeTruthy();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('hands over trimmed credentials and never a success story', () => {
    const onSubmit = vi.fn();
    render(<MgrLoginForm onSubmit={onSubmit} />);
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: '  admin@example.test ' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secret' } });
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(onSubmit).toHaveBeenCalledWith({ email: 'admin@example.test', password: 'secret', remember: true });
    expect(screen.queryByText(/welcome/i)).toBeNull();
  });

  it('renders the REST envelope as it arrived', () => {
    render(<MgrLoginForm error={{ status: 1, message: 'That password does not match.', httpStatus: 401 }} />);
    expect(screen.getByRole('alert').textContent).toContain('That password does not match.');
    expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull();
  });

  it('only offers the alternatives the host says exist', () => {
    const { unmount } = render(<MgrLoginForm />);
    expect(screen.queryByText('Use a passkey')).toBeNull();
    expect(screen.queryByText(/Continue with/)).toBeNull();
    unmount();
    const onSso = vi.fn();
    render(<MgrLoginForm passkeyEnabled ssoProviders={[{ id: 'google', label: 'Google' }]} onSso={onSso} />);
    expect(screen.getByRole('button', { name: 'Use a passkey' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Continue with Google' }));
    expect(onSso).toHaveBeenCalledWith('google');
  });
});
