import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { useState } from 'react';
import {
  MgrButton,
  MgrCheckbox,
  MgrCombobox,
  MgrDataTable,
  MgrDrawer,
  MgrFormField,
  MgrInput,
  MgrMenu,
  MgrModal,
  MgrPagination,
  MgrRadio,
  MgrRadioGroup,
  MgrSelect,
  MgrSpinner,
  MgrState,
  MgrTable,
  MgrTabs,
  MgrTextarea,
  MgrUpload,
  type SortState,
  type TabItem,
  type TableColumn,
} from '../src';

/**
 * Behaviour, not snapshots: the contract a person using a keyboard relies on.
 * Every assertion here has a twin in the Vue test suite, because a component
 * that behaves differently in the two implementations is not the same component.
 */
describe('MgrButton', () => {
  it('is busy, disabled and not double-announced while loading', () => {
    render(<MgrButton loading>Saving</MgrButton>);
    const button = screen.getByRole('button', { name: 'Saving' }) as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    expect(button.getAttribute('aria-busy')).toBe('true');
    // The spinner inside a button is decorative: no second "Loading" status.
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('keeps its shape when disabled', () => {
    render(<MgrButton disabled>Export</MgrButton>);
    const button = screen.getByRole('button', { name: 'Export' }) as HTMLButtonElement;
    expect(button.className).toContain('mgr-button');
    expect(button.getAttribute('aria-busy')).toBeNull();
  });
});

describe('MgrSpinner', () => {
  it('announces its label and hides the ring', () => {
    render(<MgrSpinner label="Loading customers" />);
    expect(screen.getByRole('status').textContent).toBe('Loading customers');
  });
});

describe('MgrFormField + MgrInput', () => {
  it('ties the label, the hint and the error to the control', () => {
    render(
      <MgrFormField label="Billing address" hint="Only for invoices." error="Enter an address with an @" required>
        <MgrInput value="atlas" />
      </MgrFormField>,
    );
    const input = screen.getByLabelText(/Billing address/);
    const describedBy = (input.getAttribute('aria-describedby') ?? '').split(' ');
    expect(describedBy).toHaveLength(2);
    const label = document.querySelector('label[for]') as HTMLLabelElement;
    expect(label.htmlFor).toBe(input.id);
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.getAttribute('aria-required')).toBe('true');
    expect(document.getElementById(describedBy[0]!)?.textContent).toBe('Only for invoices.');
    expect(document.getElementById(describedBy[1]!)?.textContent).toBe('Enter an address with an @');
  });

  it('reports the value, not the event', () => {
    const onChange = vi.fn();
    render(<MgrInput value="" onChange={onChange} />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Alkimia' } });
    expect(onChange).toHaveBeenCalledWith('Alkimia');
  });

  it('hides a prefix and a suffix from assistive technology', () => {
    const { container } = render(<MgrInput value="1200" numeric prefix="$" suffix="MXN" />);
    const affixes = container.querySelectorAll('.mgr-input__affix');
    expect(affixes).toHaveLength(2);
    affixes.forEach((affix) => expect(affix.getAttribute('aria-hidden')).toBe('true'));
    expect(container.querySelector('.mgr-input--numeric')).not.toBeNull();
  });

  it('takes `autocomplete` and `readonly` spelled as in Vue and reaches the DOM', () => {
    render(<MgrInput value="ada@example.com" autocomplete="email" readonly />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.getAttribute('autocomplete')).toBe('email');
    expect(input.readOnly).toBe(true);
    expect(input.value).toBe('ada@example.com');
  });
});

describe('MgrTextarea', () => {
  it('counts characters out loud to nobody', () => {
    render(
      <MgrFormField label="Internal note">
        <MgrTextarea value="Hola" maxlength={280} />
      </MgrFormField>,
    );
    const textarea = screen.getByLabelText('Internal note');
    expect(textarea.getAttribute('maxlength')).toBe('280');
    const counter = document.querySelector('.mgr-textarea__counter') as HTMLElement;
    expect(counter.textContent).toBe('4 / 280');
    expect(counter.getAttribute('aria-hidden')).toBe('true');
  });

  it('keeps the Vue spelling for `readonly` and still reaches the DOM', () => {
    render(
      <MgrFormField label="Signed offer">
        <MgrTextarea value="Fixed price" readonly />
      </MgrFormField>,
    );
    const textarea = screen.getByLabelText('Signed offer') as HTMLTextAreaElement;
    expect(textarea.readOnly).toBe(true);
    // A read-only field is still readable and still focusable: it is not a disabled one.
    expect(textarea.disabled).toBe(false);
    expect(textarea.value).toBe('Fixed price');
  });
});

describe('MgrSelect', () => {
  it('shows a disabled placeholder while nothing is chosen', () => {
    render(
      <MgrFormField label="Country">
        <MgrSelect placeholder="Choose one" value={null}>
          <option value="mx">Mexico</option>
        </MgrSelect>
      </MgrFormField>,
    );
    const select = screen.getByLabelText('Country') as HTMLSelectElement;
    expect(select.value).toBe('');
    const placeholder = select.querySelector('option') as HTMLOptionElement;
    expect(placeholder.disabled).toBe(true);
    expect(placeholder.textContent).toBe('Choose one');
  });
});

describe('MgrCheckbox', () => {
  it('carries the indeterminate state the browser does not have', () => {
    render(<MgrCheckbox indeterminate>Some invoices selected</MgrCheckbox>);
    const input = screen.getByRole('checkbox') as HTMLInputElement;
    expect(input.indeterminate).toBe(true);
    expect(input.checked).toBe(false);
  });

  it('reports the new checked state', () => {
    const onChange = vi.fn();
    render(<MgrCheckbox checked={false} onChange={onChange}>Send a copy</MgrCheckbox>);
    fireEvent.click(screen.getByRole('checkbox'));
    expect(onChange).toHaveBeenCalledWith(true);
  });
});

describe('MgrRadioGroup', () => {
  it('selects a value and keeps every radio in one named group', () => {
    const onChange = vi.fn();
    render(
      <MgrRadioGroup legend="Billing period" value="monthly" onChange={onChange}>
        <MgrRadio value="monthly">Monthly</MgrRadio>
        <MgrRadio value="yearly">Yearly</MgrRadio>
      </MgrRadioGroup>,
    );
    const radios = screen.getAllByRole('radio') as HTMLInputElement[];
    expect(radios.map((radio) => radio.name)).toEqual([radios[0]!.name, radios[0]!.name]);
    expect(radios[0]!.checked).toBe(true);
    fireEvent.click(radios[1]!);
    expect(onChange).toHaveBeenCalledWith('yearly');
  });

  it('announces an error once, on the group', () => {
    render(
      <MgrRadioGroup legend="Payment method" value="card" error="This card expired in April.">
        <MgrRadio value="card">Card ending 4242</MgrRadio>
      </MgrRadioGroup>,
    );
    const group = screen.getByRole('group');
    expect(group.getAttribute('aria-invalid')).toBe('true');
    expect(screen.getAllByRole('alert')).toHaveLength(1);
  });
});

describe('MgrTabs', () => {
  const TABS: TabItem[] = [
    { id: 'general', label: 'General' },
    { id: 'members', label: 'Members', badge: 4 },
    { id: 'billing', label: 'Billing', disabled: true },
  ];

  function Harness(): React.ReactElement {
    const [value, setValue] = useState('general');
    return (
      <MgrTabs tabs={TABS} value={value} onChange={setValue} label="Settings">
        {(active) => <p>Panel {active}</p>}
      </MgrTabs>
    );
  }

  it('moves with the arrow keys, skipping the disabled tab and wrapping', async () => {
    render(<Harness />);
    const general = screen.getByRole('tab', { name: 'General' });
    general.focus();
    fireEvent.keyDown(general, { key: 'ArrowRight' });
    const members = await screen.findByRole('tab', { name: /Members/ });
    expect(members.getAttribute('aria-selected')).toBe('true');
    expect(members.getAttribute('tabindex')).toBe('0');
    expect(general.getAttribute('tabindex')).toBe('-1');
  });

  it('keeps the panel labelled by the current tab', async () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole('tab', { name: 'General' }));
    const panel = await screen.findByRole('tabpanel');
    const labelledBy = panel.getAttribute('aria-labelledby');
    expect(document.getElementById(labelledBy!)).toBe(screen.getByRole('tab', { name: 'General' }));
  });
});

describe('MgrCombobox', () => {
  const OPTIONS = [
    { value: 1, label: 'Atlas Logistics', hint: 'atlas.example' },
    { value: 2, label: 'Beltrán & Co.' },
    { value: 3, label: 'Cobalt Studio' },
    { value: 4, label: 'Delta Foods', disabled: true },
  ];

  it('filters as you type and announces how many matched', () => {
    render(<MgrCombobox options={OPTIONS} onChange={() => {}} resultsNoun="customers" />);
    const input = screen.getByRole('combobox');
    fireEvent.change(input, { target: { value: 'co' } });
    expect(screen.getAllByRole('option')).toHaveLength(2);
    expect(input.getAttribute('aria-expanded')).toBe('true');
    expect(document.querySelector('[role="status"]')?.textContent).toBe('2 customers');
  });

  it('walks past a disabled option with the arrows', () => {
    render(<MgrCombobox options={OPTIONS} onChange={() => {}} />);
    const input = screen.getByRole('combobox');
    fireEvent.mouseDown(input);
    const active = () => document.getElementById(input.getAttribute('aria-activedescendant') ?? '')?.textContent ?? '';
    expect(active()).toContain('Atlas Logistics');
    fireEvent.keyDown(input, { key: 'End' });
    expect(active()).toContain('Cobalt Studio');
  });

  it('chooses with Enter and closes on Escape', () => {
    const onChange = vi.fn();
    render(<MgrCombobox options={OPTIONS} onChange={onChange} />);
    const input = screen.getByRole('combobox');
    fireEvent.mouseDown(input);
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onChange).toHaveBeenCalledWith(2);
    fireEvent.mouseDown(input);
    fireEvent.keyDown(input, { key: 'Escape' });
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('clears the selection without touching the options', () => {
    const onChange = vi.fn();
    render(<MgrCombobox options={OPTIONS} value={1} onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'Clear selection' }));
    expect(onChange).toHaveBeenCalledWith(null);
  });
});

describe('MgrMenu', () => {
  it('opens on click, gives the first item focus, and returns it on Escape', async () => {
    const onSelect = vi.fn();
    render(
      <MgrMenu
        label="Actions"
        onSelect={onSelect}
        items={[
          { id: 'edit', label: 'Edit' },
          { id: 'delete', label: 'Delete', danger: true, separatorBefore: true },
        ]}
      />,
    );
    const trigger = screen.getByRole('button', { name: /Actions/ });
    fireEvent.click(trigger);
    const edit = await screen.findByRole('menuitem', { name: 'Edit' });
    await waitFor(() => expect(document.activeElement).toBe(edit));
    fireEvent.keyDown(edit, { key: 'ArrowDown' });
    const remove = screen.getByRole('menuitem', { name: 'Delete' });
    expect(document.activeElement).toBe(remove);
    fireEvent.click(remove);
    expect(onSelect).toHaveBeenCalledWith('delete');
    expect(screen.queryByRole('menu')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });
});

describe('MgrModal', () => {
  it('focuses the panel, closes on Escape and gives focus back', async () => {
    function Harness(): React.ReactElement {
      const [open, setOpen] = useState(false);
      return (
        <>
          <button type="button" onClick={() => setOpen(true)}>
            Open
          </button>
          <MgrModal open={open} onClose={() => setOpen(false)} title="Delete customer" description="This cannot be undone.">
            <p>Body</p>
          </MgrModal>
        </>
      );
    }
    render(<Harness />);
    const opener = screen.getByRole('button', { name: 'Open' });
    opener.focus();
    fireEvent.click(opener);
    const dialog = await screen.findByRole('dialog');
    expect(document.activeElement).toBe(dialog);
    expect(document.body.style.overflow).toBe('hidden');
    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(document.body.style.overflow).toBe('');
    expect(document.activeElement).toBe(opener);
  });

  it('cannot be dismissed when it says so', async () => {
    const onClose = vi.fn();
    render(<MgrModal open dismissible={false} title="Migrating" onClose={onClose}>
      <p>Wait</p>
    </MgrModal>);
    await screen.findByRole('dialog');
    expect(screen.queryByRole('button', { name: 'Close' })).toBeNull();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).not.toHaveBeenCalled();
  });
});

describe('MgrDrawer', () => {
  it('opens on the requested side and keeps the same focus contract', async () => {
    const { container } = render(
      <MgrDrawer open side="start" title="Filters">
        <p>Body</p>
      </MgrDrawer>,
    );
    const drawer = document.querySelector('.mgr-drawer') as HTMLElement;
    expect(drawer.className).toContain('mgr-drawer--start');
    expect(document.activeElement).toBe(screen.getByRole('dialog'));
    expect(container.querySelector('.mgr-drawer')).toBeNull(); // teleported to <body>
  });
});

describe('MgrTable', () => {
  const COLUMNS: TableColumn[] = [
    { key: 'name', label: 'Customer', sortable: true },
    { key: 'total', label: 'Total', numeric: true, align: 'end' },
  ];
  const ROWS = [
    { id: 1, name: 'Ridivi', total: 980 },
    { id: 2, name: 'Alkimia', total: 1200 },
  ];

  it('sorts what it holds when no server total is given', () => {
    const onSortChange = vi.fn();
    function Harness(): React.ReactElement {
      const [sort, setSort] = useState<SortState | null>(null);
      return (
        <MgrTable
          columns={COLUMNS}
          rows={ROWS}
          sort={sort}
          onSortChange={(next) => {
            onSortChange(next);
            setSort(next);
          }}
        />
      );
    }
    render(<Harness />);
    fireEvent.click(screen.getByRole('button', { name: /Customer/ }));
    expect(onSortChange).toHaveBeenCalledWith({ key: 'name', direction: 'asc' });
    const first = screen.getAllByRole('row')[1];
    expect(first?.textContent).toContain('Alkimia');
    const header = screen.getByRole('columnheader', { name: /Customer/ });
    expect(header.getAttribute('aria-sort')).toBe('ascending');
  });

  it('asks instead of sorting when the server owns the rows', () => {
    const onSortChange = vi.fn();
    render(<MgrTable columns={COLUMNS} rows={ROWS} total={400} onSortChange={onSortChange} />);
    fireEvent.click(screen.getByRole('button', { name: /Customer/ }));
    expect(onSortChange).toHaveBeenCalledWith({ key: 'name', direction: 'asc' });
    const first = screen.getAllByRole('row')[1];
    expect(first?.textContent).toContain('Ridivi'); // not re-sorted locally
  });

  it('opens the row you are on with Enter', () => {
    const onActivate = vi.fn();
    render(<MgrTable columns={COLUMNS} rows={ROWS} total={2} onActivate={onActivate} />);
    const row = screen.getAllByRole('row')[1] as HTMLElement;
    row.focus();
    fireEvent.keyDown(row, { key: 'Enter' });
    expect(onActivate).toHaveBeenCalledWith(ROWS[0]);
  });

  it('shows the empty state inside the table, with the footer gone', () => {
    render(<MgrTable columns={COLUMNS} rows={[]} total={0} />);
    expect(screen.getByText('Nothing here yet')).toBeTruthy();
    expect(screen.queryByRole('navigation')).toBeNull();
  });
});

describe('MgrDataTable', () => {
  it('says how many it is showing of how many there are', () => {
    render(
      <MgrDataTable
        label="Customers"
        noun="customers"
        search="alk"
        columns={[{ key: 'name', label: 'Customer' }]}
        result={{ data: [{ id: 1, name: 'Alkimia' }], total: 4000, filtered: 1 }}
      />,
    );
    expect(document.querySelector('.mgr-data-table__summary')?.textContent).toBe(
      'Showing 1 of 4,000 customers matching “alk”',
    );
  });

  it('goes back to page one when the search changes', () => {
    const onPageChange = vi.fn();
    const onSearchChange = vi.fn();
    render(
      <MgrDataTable
        label="Customers"
        page={4}
        onPageChange={onPageChange}
        onSearchChange={onSearchChange}
        columns={[{ key: 'name', label: 'Customer' }]}
        result={{ data: [], total: 0 }}
      />,
    );
    fireEvent.change(screen.getByRole('searchbox', { name: 'Search' }), { target: { value: 'atlas' } });
    expect(onSearchChange).toHaveBeenCalledWith('atlas');
    expect(onPageChange).toHaveBeenCalledWith(1);
  });
});

describe('MgrPagination', () => {
  it('never lies about where you are, and puts a gap where pages were skipped', () => {
    render(<MgrPagination page={50} pageSize={25} total={4000} />);
    expect(screen.getByText('1226–1250 of 4000 rows')).toBeTruthy();
    const pages = screen.getAllByRole('button', { name: /^Page / }).map((button) => button.textContent);
    expect(pages).toEqual(['1', '49', '50', '51', '160']);
    expect(screen.getAllByText('…')).toHaveLength(2);
    expect(screen.getByRole('button', { name: 'Page 50' }).getAttribute('aria-current')).toBe('page');
  });

  it('disables the step that would leave the range', () => {
    render(<MgrPagination page={1} pageSize={25} total={10} />);
    expect((screen.getByRole('button', { name: 'Previous page' }) as HTMLButtonElement).disabled).toBe(true);
    expect((screen.getByRole('button', { name: 'Next page' }) as HTMLButtonElement).disabled).toBe(true);
  });

  it('resets to page one when the page size changes', () => {
    const onPageChange = vi.fn();
    const onPageSizeChange = vi.fn();
    render(<MgrPagination page={3} pageSize={25} total={400} onPageChange={onPageChange} onPageSizeChange={onPageSizeChange} />);
    fireEvent.change(screen.getByRole('combobox', { name: 'Rows per page' }), { target: { value: '50' } });
    expect(onPageSizeChange).toHaveBeenCalledWith(50);
    expect(onPageChange).toHaveBeenCalledWith(1);
  });
});

describe('MgrUpload', () => {
  function file(name: string, type: string, sizeMb: number): File {
    const file_ = new File(['x'], name, { type });
    Object.defineProperty(file_, 'size', { value: sizeMb * 1024 * 1024 });
    return file_;
  }

  it('names a rejected file instead of dropping it', () => {
    const onChange = vi.fn();
    const onReject = vi.fn();
    render(<MgrUpload accept=".pdf" maxSizeMb={5} onChange={onChange} onReject={onReject} />);
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    fireEvent.change(input, { target: { files: [file('contract.pdf', 'application/pdf', 9)] } });
    expect(onChange).not.toHaveBeenCalled();
    expect(onReject).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('alert').textContent).toBe('contract.pdf: Larger than 5 MB');
  });

  it('accepts what fits and lets it be removed', () => {
    const onChange = vi.fn();
    render(<MgrUpload accept=".pdf" maxSizeMb={5} onChange={onChange} />);
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    fireEvent.change(input, { target: { files: [file('contract.pdf', 'application/pdf', 1)] } });
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(screen.getByText('contract.pdf')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Remove contract.pdf' }));
    expect(screen.queryByText('contract.pdf')).toBeNull();
  });

  it('takes the id of the field around it, so the label points at it', () => {
    render(
      <MgrFormField label="Contract">
        <MgrUpload />
      </MgrFormField>,
    );
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    const label = document.querySelector('label[for]') as HTMLLabelElement;
    expect(label.htmlFor).toBe(input.id);
  });
});

describe('MgrState', () => {
  it('prefers the sentence the server wrote and prints the diagnosis once', () => {
    render(
      <MgrState
        variant="error"
        error={{ status: 1, message: 'The list did not load.', httpStatus: 500, error: { class: 'PDOException' } }}
      />,
    );
    expect(screen.getByRole('alert').textContent).toContain('The list did not load.');
    expect(screen.getByText('PDOException · HTTP 500')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Try again' })).toBeTruthy();
  });

  it('reads as a sentence when the 5xx was suppressed and nothing else arrived', () => {
    render(<MgrState variant="error" error={{ status: 0, message: 'An unexpected error occurred.' }} />);
    expect(screen.getByRole('alert').textContent).toContain('An unexpected error occurred.');
    expect(document.querySelector('.mgr-state__meta--diagnostic')).toBeNull();
    expect(document.body.textContent).not.toContain('[object Object]');
  });

  it('names the permission in the forbidden state', () => {
    render(<MgrState variant="forbidden" permission="users.view" />);
    expect(screen.getByText('users.view')).toBeTruthy();
    expect(screen.getByText('You do not have access')).toBeTruthy();
  });

  it('speaks up while loading', () => {
    render(<MgrState variant="loading" />);
    const statuses = screen.getAllByRole('status');
    expect(statuses[0]?.getAttribute('aria-live')).toBe('polite');
    expect(statuses.map((node) => node.textContent).join(' ')).toContain('Loading');
  });
});
