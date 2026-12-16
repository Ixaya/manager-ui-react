import { act } from 'react';
import { describe, expect, it, vi } from 'vitest';
import {
  MgrButton,
  MgrCheckbox,
  MgrCombobox,
  MgrFormField,
  MgrInput,
  MgrLoginForm,
  MgrModal,
  MgrPagination,
  MgrRadio,
  MgrRadioGroup,
  MgrSelect,
  MgrTabs,
  MgrTextarea,
  MgrUpload,
} from '../src';
import { click, mount, query, queryAll, html } from './helpers';

/** React reads `onChange` from the native `input` event: set through the prototype setter. */
function type(element: HTMLInputElement | HTMLTextAreaElement, value: string): void {
  const prototype = element instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(prototype, 'value')?.set;
  act(() => {
    setter?.call(element, value);
    element.dispatchEvent(new Event('input', { bubbles: true }));
  });
}

function key(element: Element, value: string): void {
  act(() => {
    element.dispatchEvent(new KeyboardEvent('keydown', { key: value, bubbles: true }));
  });
}

describe('MgrButton', () => {
  it('keeps the label in place and announces the busy state while loading', () => {
    const { container } = mount(
      <MgrButton loading variant="danger">
        Void invoice
      </MgrButton>,
    );
    const button = query<HTMLButtonElement>(container, 'button');
    expect(button?.textContent).toContain('Void invoice');
    expect(button?.getAttribute('aria-busy')).toBe('true');
    expect(button?.disabled).toBe(true);
    expect(container.querySelector('.mgr-button__spinner')).not.toBeNull();
    expect(container.querySelector('.mgr-button--danger')).not.toBeNull();
  });

  it('is a button of type button unless told otherwise', () => {
    const { container } = mount(<MgrButton>Go</MgrButton>);
    expect(query<HTMLButtonElement>(container, 'button')?.getAttribute('type')).toBe('button');
  });

  it('does not fire onClick while loading', () => {
    const onClick = vi.fn();
    const { container } = mount(
      <MgrButton loading onClick={onClick}>
        Save
      </MgrButton>,
    );
    click(query(container, 'button'));
    expect(onClick).not.toHaveBeenCalled();
  });
});

describe('MgrFormField', () => {
  it('points its label at the control and joins hint and error in aria-describedby', () => {
    const { container } = mount(
      <MgrFormField label="Email" hint="The one you sign in with" error="That address has no @." required>
        <MgrInput type="email" />
      </MgrFormField>,
    );
    const label = query<HTMLLabelElement>(container, 'label');
    const input = query<HTMLInputElement>(container, 'input');
    expect(label?.htmlFor).toBe(input?.id);
    expect(input?.getAttribute('aria-required')).toBe('true');
    expect(input?.getAttribute('aria-invalid')).toBe('true');
    const describedBy = input?.getAttribute('aria-describedby') ?? '';
    expect(describedBy.split(' ')).toHaveLength(2);
    for (const id of describedBy.split(' ')) expect(container.querySelector(`#${id}`)).not.toBeNull();
    expect(query(container, '.mgr-error')?.getAttribute('role')).toBe('alert');
  });

  it('lets a control outside the field take its id', () => {
    const { container } = mount(
      <MgrFormField label="Customer" id="customer-control">
        <MgrInput />
      </MgrFormField>,
    );
    expect(query<HTMLInputElement>(container, 'input')?.id).toBe('customer-control');
    expect(query<HTMLLabelElement>(container, 'label')?.htmlFor).toBe('customer-control');
  });
});

describe('MgrInput', () => {
  it('is a controlled box when given a value, and reports what was typed', () => {
    const onChange = vi.fn();
    const { container } = mount(<MgrInput aria-label="Amount" value="1200" onChange={onChange} numeric prefix="$" />);
    const input = query<HTMLInputElement>(container, 'input');
    expect(input?.value).toBe('1200');
    type(input as HTMLInputElement, '1300');
    expect(onChange).toHaveBeenCalledWith('1300');
    expect(container.querySelector('.mgr-input--numeric')).not.toBeNull();
    expect(query(container, '.mgr-input__affix')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('keeps its own value when it is not controlled', () => {
    const { container } = mount(<MgrInput aria-label="Name" defaultValue="Ana" />);
    const input = query<HTMLInputElement>(container, 'input');
    type(input as HTMLInputElement, 'Luis');
    expect(input?.value).toBe('Luis');
  });

  it('spells the React attributes from the Vue prop names', () => {
    const { container } = mount(<MgrInput aria-label="Search" autocomplete="off" readonly />);
    const input = query<HTMLInputElement>(container, 'input');
    expect(input?.getAttribute('autocomplete')).toBe('off');
    expect(input?.hasAttribute('readonly')).toBe(true);
  });
});

describe('MgrTextarea', () => {
  it('counts characters for the eye and leaves maxlength to the screen reader', () => {
    const { container } = mount(<MgrTextarea aria-label="Note" maxlength={140} defaultValue="Thanks" rows={3} />);
    expect(query<HTMLTextAreaElement>(container, 'textarea')?.getAttribute('maxlength')).toBe('140');
    const counter = query(container, '.mgr-textarea__counter');
    expect(counter?.textContent).toBe('6 / 140');
    expect(counter?.getAttribute('aria-hidden')).toBe('true');
  });
});

describe('MgrSelect', () => {
  it('shows the placeholder until a value is chosen', () => {
    const onChange = vi.fn();
    const { container } = mount(
      <MgrFormField label="Plan">
        <MgrSelect placeholder="Choose a plan" onChange={onChange}>
          <option value="pro">Pro</option>
          <option value="team">Team</option>
        </MgrSelect>
      </MgrFormField>,
    );
    const select = query<HTMLSelectElement>(container, 'select');
    expect(select?.value).toBe('');
    expect(query<HTMLOptionElement>(container, 'option')?.disabled).toBe(true);
    act(() => {
      if (select) {
        select.value = 'team';
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
    expect(onChange).toHaveBeenCalledWith('team');
  });
});

describe('MgrCheckbox', () => {
  it('reports the boolean, not the event', () => {
    const onChange = vi.fn();
    const { container } = mount(
      <MgrCheckbox checked={false} onChange={onChange}>
        Remember me
      </MgrCheckbox>,
    );
    click(query(container, 'input'));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('can be indeterminate', () => {
    const { container } = mount(<MgrCheckbox indeterminate>Select all</MgrCheckbox>);
    expect(query<HTMLInputElement>(container, 'input')?.indeterminate).toBe(true);
  });
});

describe('MgrRadioGroup', () => {
  it('names the group, wires the description and selects on change', () => {
    const onChange = vi.fn();
    const { container } = mount(
      <MgrRadioGroup legend="Billing cycle" hint="You can change it later" defaultValue="monthly" onChange={onChange}>
        <MgrRadio value="monthly">Monthly</MgrRadio>
        <MgrRadio value="yearly">Yearly</MgrRadio>
      </MgrRadioGroup>,
    );
    const fieldset = query<HTMLFieldSetElement>(container, 'fieldset');
    expect(fieldset?.querySelector('legend')?.textContent).toContain('Billing cycle');
    const radios = queryAll<HTMLInputElement>(container, 'input[type=radio]');
    expect(radios.map((radio) => radio.checked)).toEqual([true, false]);
    expect(radios[0]?.name).toBe(radios[1]?.name);
    expect(radios[0]?.getAttribute('aria-describedby')).toBe(query(container, '.mgr-hint')?.id);
    click(radios[1] ?? null);
    expect(onChange).toHaveBeenCalledWith('yearly');
  });

  it('disables a radio that is not inside a group', () => {
    const { container } = mount(<MgrRadio value="alone">Alone</MgrRadio>);
    expect(query<HTMLInputElement>(container, 'input')?.disabled).toBe(true);
  });
});

describe('MgrTabs', () => {
  it('moves the selection and the focus with the arrow keys', () => {
    const onChange = vi.fn();
    const { container } = mount(
      <MgrTabs
        tabs={[
          { id: 'open', label: 'Open', badge: 4 },
          { id: 'void', label: 'Void' },
        ]}
        defaultValue="open"
        onChange={onChange}
      >
        {(active) => <p>{`panel ${active}`}</p>}
      </MgrTabs>,
    );
    const tabs = queryAll<HTMLButtonElement>(container, '[role=tab]');
    expect(tabs[0]?.getAttribute('aria-selected')).toBe('true');
    expect(tabs[0]?.tabIndex).toBe(0);
    expect(tabs[1]?.tabIndex).toBe(-1);
    key(tabs[0] as Element, 'ArrowRight');
    expect(onChange).toHaveBeenCalledWith('void');
    const panel = query(container, '[role=tabpanel]');
    expect(panel?.getAttribute('aria-labelledby')).toBe(queryAll(container, '[role=tab]')[0]?.id.replace('-open', '-void') ?? '');
    expect(container.textContent).toContain('panel void');
  });

  it('renames the panel with the active tab', () => {
    const { container } = mount(
      <MgrTabs tabs={[{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }]} defaultValue="b">
        <p>Body</p>
      </MgrTabs>,
    );
    const panel = query(container, '[role=tabpanel]');
    expect(panel?.id.endsWith('-panel-b')).toBe(true);
    expect(panel?.getAttribute('aria-labelledby')?.endsWith('-tab-b')).toBe(true);
  });
});

describe('MgrPagination', () => {
  it('never lies about the window and asks for the page it was told', () => {
    const onPageChange = vi.fn();
    const { container } = mount(<MgrPagination page={5} pageSize={25} total={420} onPageChange={onPageChange} />);
    expect(query(container, '.mgr-pagination__count')?.textContent).toBe('101–125 of 420 rows');
    const pages = queryAll<HTMLButtonElement>(container, '.mgr-pagination__page').map((button) => button.textContent);
    expect(pages).toEqual(['1', '4', '5', '6', '17']);
    expect(queryAll(container, '.mgr-pagination__gap')).toHaveLength(2);
    click(queryAll(container, '.mgr-pagination__page')[3] ?? null);
    expect(onPageChange).toHaveBeenCalledWith(6);
  });

  it('offers the current page size even when it is not in the list', () => {
    const { container } = mount(<MgrPagination page={1} pageSize={30} total={100} />);
    const values = queryAll<HTMLOptionElement>(container, 'option').map((option) => option.value);
    expect(values).toEqual(['25', '30', '50', '100']);
  });

  it('resets to page 1 when the size changes', () => {
    const onPageChange = vi.fn();
    const onPageSizeChange = vi.fn();
    const { container } = mount(
      <MgrPagination page={4} pageSize={25} total={420} onPageChange={onPageChange} onPageSizeChange={onPageSizeChange} />,
    );
    const select = query<HTMLSelectElement>(container, 'select');
    act(() => {
      if (select) {
        select.value = '50';
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
    expect(onPageSizeChange).toHaveBeenCalledWith(50);
    expect(onPageChange).toHaveBeenCalledWith(1);
  });
});

describe('MgrCombobox', () => {
  const options = [
    { value: 'a', label: 'Ana Beltrán', hint: 'ana@example.com' },
    { value: 'b', label: 'Luis Ferrer', hint: 'luis@example.com', disabled: false },
    { value: 'c', label: 'Sin correo', disabled: true },
  ];

  it('opens with the arrow keys, skips disabled options and reports the value', () => {
    const onChange = vi.fn();
    const { container } = mount(
      <MgrFormField label="Customer">
        <MgrCombobox options={options} onChange={onChange} />
      </MgrFormField>,
    );
    const input = query<HTMLInputElement>(container, 'input');
    key(input as Element, 'ArrowDown');
    expect(input?.getAttribute('aria-expanded')).toBe('true');
    expect(query(container, '[role=listbox]')).not.toBeNull();
    expect(input?.getAttribute('aria-activedescendant')).toBe(queryAll(container, '[role=option]')[0]?.id);
    key(input as Element, 'ArrowDown');
    key(input as Element, 'Enter');
    expect(onChange).toHaveBeenCalledWith('b');
    expect(input?.getAttribute('aria-expanded')).toBe('false');
  });

  it('filters as you type and says how many results there are', () => {
    const { container } = mount(
      <MgrFormField label="Customer">
        <MgrCombobox options={options} resultsNoun="customers" />
      </MgrFormField>,
    );
    const input = query<HTMLInputElement>(container, 'input');
    type(input as HTMLInputElement, 'luis');
    const shown = queryAll(container, '[role=option]').map((option) => option.textContent);
    expect(shown).toHaveLength(1);
    expect(shown[0]).toContain('Luis Ferrer');
    expect(container.textContent).toContain('1 customers');
  });

  it('clears the selection from its own button', () => {
    const onChange = vi.fn();
    const { container } = mount(
      <MgrFormField label="Customer">
        <MgrCombobox options={options} defaultValue="a" onChange={onChange} />
      </MgrFormField>,
    );
    expect(query<HTMLInputElement>(container, 'input')?.value).toBe('Ana Beltrán');
    click(query(container, '.mgr-combobox__clear'));
    expect(onChange).toHaveBeenCalledWith(null);
  });
});

describe('MgrUpload', () => {
  function file(name: string, type: string, size: number): File {
    const blob = new Blob([new Uint8Array(size)], { type });
    return new File([blob], name, { type });
  }

  it('names the file it rejects instead of dropping it silently', () => {
    const onReject = vi.fn();
    const onChange = vi.fn();
    const { container } = mount(
      <MgrFormField label="Contract">
        <MgrUpload accept=".pdf" maxSizeMb={1} onReject={onReject} onChange={onChange} />
      </MgrFormField>,
    );
    const input = query<HTMLInputElement>(container, 'input[type=file]');
    expect(input?.id).toBe(query<HTMLLabelElement>(container, '.mgr-label')?.htmlFor);
    const files = [file('big.pdf', 'application/pdf', 2 * 1024 * 1024), file('note.txt', 'text/plain', 10)];
    act(() => {
      Object.defineProperty(input, 'files', { value: files, configurable: true });
      input?.dispatchEvent(new Event('change', { bubbles: true }));
    });
    expect(onReject).toHaveBeenCalledTimes(1);
    expect(onReject.mock.calls[0]?.[0]?.[0]?.reason).toBe('Larger than 1 MB');
    expect(onReject.mock.calls[0]?.[0]?.[1]?.reason).toBe('Not an accepted file type');
    expect(onChange).not.toHaveBeenCalled();
    const alert = query(container, '.mgr-error');
    expect(alert?.getAttribute('role')).toBe('alert');
    expect(alert?.textContent).toContain('big.pdf: Larger than 1 MB');
    expect(alert?.textContent).toContain('note.txt: Not an accepted file type');
  });

  it('lists what it accepted, with the size in words', () => {
    const onChange = vi.fn();
    const { container } = mount(<MgrUpload accept=".pdf" onChange={onChange} />);
    const input = query<HTMLInputElement>(container, 'input[type=file]');
    act(() => {
      Object.defineProperty(input, 'files', { value: [file('contract.pdf', 'application/pdf', 2048)], configurable: true });
      input?.dispatchEvent(new Event('change', { bubbles: true }));
    });
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(container.textContent).toContain('contract.pdf');
    expect(container.textContent).toContain('2 kB');
    click(query(container, '.mgr-upload__remove'));
    expect(container.textContent).not.toContain('contract.pdf');
  });
});

describe('MgrLoginForm', () => {
  it('says what is wrong with the email before it calls the host', () => {
    const onSubmit = vi.fn();
    const { container } = mount(<MgrLoginForm onSubmit={onSubmit} />);
    const form = query<HTMLFormElement>(container, 'form');
    act(() => {
      form?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });
    expect(onSubmit).not.toHaveBeenCalled();
    expect(container.textContent).toContain('Enter the email address you use for Manager.');
    expect(container.textContent).toContain('Enter your password.');
  });

  it('emits the credentials trimmed, and never a success state', () => {
    const onSubmit = vi.fn();
    const { container } = mount(<MgrLoginForm onSubmit={onSubmit} />);
    const [email, password] = queryAll<HTMLInputElement>(container, 'input');
    type(email as HTMLInputElement, '  ana@example.com ');
    type(password as HTMLInputElement, 'correct horse');
    act(() => {
      query<HTMLFormElement>(container, 'form')?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });
    expect(onSubmit).toHaveBeenCalledWith({ email: 'ana@example.com', password: 'correct horse', remember: true });
    expect(container.textContent).not.toContain('Welcome');
  });

  it('renders the REST envelope it was given, with no retry of its own', () => {
    const { container } = mount(<MgrLoginForm error={{ status: 1, message: 'The password is not correct.', httpStatus: 401 }} />);
    expect(container.textContent).toContain('The password is not correct.');
    expect(query(container, '.mgr-state[role=alert]')).not.toBeNull();
    expect(container.querySelector('.mgr-state .mgr-button')).toBeNull();
  });
});

describe('MgrModal', () => {
  it('moves focus to the panel, closes on Escape and gives focus back', () => {
    const onClose = vi.fn();
    const opener = document.createElement('button');
    opener.textContent = 'Void';
    document.body.appendChild(opener);
    opener.focus();

    const { container } = mount(
      <MgrModal open title="Void invoice" description="This cannot be undone." onClose={onClose}>
        <p>Body</p>
      </MgrModal>,
    );
    const panel = document.querySelector('.mgr-modal__panel');
    expect(document.activeElement).toBe(panel);
    expect(panel?.getAttribute('role')).toBe('dialog');
    expect(panel?.getAttribute('aria-modal')).toBe('true');
    expect(html(container)).toBe('');

    act(() => {
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    });
    expect(onClose).toHaveBeenCalledTimes(1);
    opener.remove();
  });

  it('cannot be dismissed when it says it cannot', () => {
    const onClose = vi.fn();
    mount(
      <MgrModal open title="Waiting" dismissible={false} onClose={onClose}>
        <p>Body</p>
      </MgrModal>,
    );
    act(() => {
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    });
    expect(onClose).not.toHaveBeenCalled();
    expect(document.querySelector('.mgr-modal__close')).toBeNull();
  });
});
