import { useState } from 'react';
import {
  MgrButton,
  MgrCheckbox,
  MgrCombobox,
  MgrFormField,
  MgrInput,
  MgrRadio,
  MgrRadioGroup,
  MgrSelect,
  MgrTextarea,
  MgrUpload,
  type ComboboxOption,
} from '@ixaya/manager-ui-react';
import { Demo } from '../demo';

const OWNERS: ComboboxOption[] = [
  { value: 1, label: 'Atlas Logistics', hint: 'atlas.example' },
  { value: 2, label: 'Beltrán & Co.', hint: 'beltran.example' },
  { value: 3, label: 'Cobalt Studio' },
  { value: 4, label: 'Delta Foods', disabled: true },
  { value: 5, label: 'Farol Energy' },
];

/**
 * The form the Vue gallery renders, field for field.
 *
 * It is not a demo of a form: it is the measuring instrument for «same look». The
 * capture at 1440 px of this page and of the Vue gallery's `#/forms/form-field`
 * are the two halves of the comparison, and `gallery/compare/styles.mjs` walks
 * both pages and compares every computed property it finds.
 */
export function CustomerForm() {
  const [form, setForm] = useState({
    company: '',
    email: '',
    country: null as string | null,
    owner: null as string | number | null,
    amount: '',
    plan: 'monthly',
    notify: true,
    note: '',
  });
  const [errors, setErrors] = useState<Record<string, string | null>>({ company: null, email: null, amount: null });
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  function validate(): boolean {
    const next: Record<string, string | null> = {
      company: form.company.trim() === '' ? 'Enter the customer name as it appears on the invoice.' : null,
      email:
        form.email !== '' && !form.email.includes('@')
          ? 'Enter an address with an @: the invoice goes here.'
          : form.email === ''
            ? 'A billing address is required.'
            : null,
      amount: form.amount === '' ? 'Enter the amount, or write 0 for a trial.' : null,
    };
    setErrors(next);
    return !next.company && !next.email && !next.amount;
  }

  async function save(): Promise<void> {
    setSubmitted(true);
    if (!validate()) return;
    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    setSaving(false);
  }

  return (
    <form
      className="form"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        void save();
      }}
    >
      <div className="form__grid">
        <MgrFormField label="Customer name" required error={errors.company} hint="As it appears on the invoice.">
          <MgrInput value={form.company} onChange={(value) => setForm((c) => ({ ...c, company: value }))} placeholder="Beltrán & Co." />
        </MgrFormField>

        <MgrFormField label="Billing address" required error={errors.email} hint="Only used for invoices.">
          <MgrInput
            value={form.email}
            onChange={(value) => setForm((c) => ({ ...c, email: value }))}
            type="email"
            placeholder="billing@example.com"
          />
        </MgrFormField>

        <MgrFormField label="Country" hint="Decides the tax rules.">
          <MgrSelect value={form.country} onChange={(value) => setForm((c) => ({ ...c, country: value }))} placeholder="Choose one">
            <option value="mx">Mexico</option>
            <option value="us">United States</option>
            <option value="es">Spain</option>
          </MgrSelect>
        </MgrFormField>

        <MgrFormField label="Account owner" hint="Who answers when they call.">
          <MgrCombobox
            value={form.owner}
            onChange={(value) => setForm((c) => ({ ...c, owner: value }))}
            options={OWNERS}
            placeholder="Start typing a name"
            resultsNoun="customers"
          />
        </MgrFormField>

        <MgrFormField label="Monthly amount" error={errors.amount} hint="In Mexican pesos.">
          <MgrInput
            value={form.amount}
            onChange={(value) => setForm((c) => ({ ...c, amount: value }))}
            numeric
            prefix="$"
            placeholder="0.00"
          />
        </MgrFormField>

        <MgrFormField label="Contract" hint="PDF, up to 5 MB.">
          <MgrUpload accept=".pdf,application/pdf" maxSizeMb={5} />
        </MgrFormField>
      </div>

      <MgrRadioGroup
        value={form.plan}
        onChange={(value) => setForm((c) => ({ ...c, plan: String(value) }))}
        legend="Billing period"
        hint="Change it whenever you like."
      >
        <MgrRadio value="monthly">Monthly</MgrRadio>
        <MgrRadio value="yearly">Yearly, two months free</MgrRadio>
      </MgrRadioGroup>

      <MgrCheckbox checked={form.notify} onChange={(checked) => setForm((c) => ({ ...c, notify: checked }))}>
        Send the customer a copy of every invoice
      </MgrCheckbox>

      <MgrFormField label="Internal note">
        <MgrTextarea
          value={form.note}
          onChange={(value) => setForm((c) => ({ ...c, note: value }))}
          maxlength={280}
          rows={3}
          placeholder="Anything the next person needs to know."
        />
      </MgrFormField>

      <div className="form__actions">
        {submitted && !saving && Object.values(errors).every((value) => value === null) ? (
          <p className="form__ok" role="status">
            Customer saved.
          </p>
        ) : submitted && !saving ? (
          <p className="form__bad" role="alert">
            {Object.values(errors).filter(Boolean).length} field(s) need attention.
          </p>
        ) : null}
        <MgrButton variant="ghost" type="button">
          Cancel
        </MgrButton>
        <MgrButton type="submit" loading={saving}>
          {saving ? 'Saving' : 'Save customer'}
        </MgrButton>
      </div>
    </form>
  );
}

export function FormsPage() {
  return (
    <>
      <Demo id="button" title="Buttons" component="MgrButton" detail="One primary per region; disabled controls keep their shape.">
        <div className="row">
          <MgrButton variant="primary">Save changes</MgrButton>
          <MgrButton variant="secondary">Export</MgrButton>
          <MgrButton variant="ghost">Cancel</MgrButton>
          <MgrButton variant="danger">Delete customer</MgrButton>
        </div>
        <div className="row">
          <MgrButton size="sm">Small</MgrButton>
          <MgrButton size="md">Medium</MgrButton>
          <MgrButton size="lg">Large</MgrButton>
        </div>
        <div className="row">
          <MgrButton loading>Saving</MgrButton>
          <MgrButton disabled>Disabled</MgrButton>
          <MgrButton variant="secondary" iconOnly aria-label="Edit customer">
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
              <path d="M3 13h2.5L13 5.5 10.5 3 3 10.5z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
            </svg>
          </MgrButton>
        </div>
        <div className="row row--form">
          <MgrButton variant="primary" block>
            Save and close
          </MgrButton>
        </div>
      </Demo>

      <Demo
        id="form-field"
        title="The customer form"
        component="MgrFormField"
        detail="This form is the pattern: each field owns its label, hint and error, and the error only appears after someone tries to save. The same form, with the same markup, is what the Vue implementation renders."
        wide
      >
        <CustomerForm />
      </Demo>

      <Demo id="input" title="Input" component="MgrInput">
        <div className="grid-2">
          <MgrFormField label="Default">
            <MgrInput placeholder="Type here" />
          </MgrFormField>
          <MgrFormField label="With a prefix">
            <MgrInput numeric prefix="$" placeholder="0.00" />
          </MgrFormField>
          <MgrFormField label="With a suffix">
            <MgrInput suffix="days" placeholder="30" />
          </MgrFormField>
          <MgrFormField label="Read only" hint="Comes from the contract.">
            <MgrInput value="ATL-9042" readonly />
          </MgrFormField>
          <MgrFormField label="Disabled">
            <MgrInput disabled placeholder="Not editable" />
          </MgrFormField>
          <MgrFormField label="Invalid" error="This does not look like a domain.">
            <MgrInput value="atlas" />
          </MgrFormField>
        </div>
      </Demo>

      <Demo id="textarea" title="Textarea" component="MgrTextarea" detail="The counter is decoration; `maxlength` is what a screen reader announces.">
        <div className="grid-2">
          <MgrFormField label="Default">
            <MgrTextarea value="Please call before 10." rows={3} />
          </MgrFormField>
          <MgrFormField label="With a limit">
            <MgrTextarea value="Short note." maxlength={120} rows={3} />
          </MgrFormField>
        </div>
      </Demo>

      <Demo id="select" title="Select" component="MgrSelect" detail="A native select, styled: keyboard, type-ahead and the phone picker come from the browser.">
        <div className="grid-2">
          <MgrFormField label="With a placeholder">
            <MgrSelect placeholder="Choose a country">
              <option value="mx">Mexico</option>
              <option value="us">United States</option>
              <option value="es">Spain</option>
            </MgrSelect>
          </MgrFormField>
          <MgrFormField label="Disabled">
            <MgrSelect disabled>
              <option>Only one option</option>
            </MgrSelect>
          </MgrFormField>
        </div>
      </Demo>

      <Demo id="combobox" title="Combobox" component="MgrCombobox" detail="Type to filter; disabled options are skipped by the arrows, not by the eye.">
        <div className="grid-2">
          <MgrFormField label="Searchable list" hint="Type to filter. Disabled options are skipped by the keyboard.">
            <MgrCombobox options={OWNERS} placeholder="Find a customer" resultsNoun="customers" />
          </MgrFormField>
          <MgrFormField label="Empty result" hint="What you get when nothing matches.">
            <MgrCombobox options={[]} placeholder="Find a customer" emptyText="No customer matches that name" />
          </MgrFormField>
        </div>
      </Demo>

      <Demo id="checkbox" title="Checkbox" component="MgrCheckbox" detail="The native input keeps the keyboard behaviour; only its painting is ours.">
        <div className="stack">
          <MgrCheckbox checked>Send a copy to the customer</MgrCheckbox>
          <MgrCheckbox checked={false}>Include the invoice as an attachment</MgrCheckbox>
          <MgrCheckbox checked={false} indeterminate>
            Some invoices selected
          </MgrCheckbox>
          <MgrCheckbox checked disabled>
            Disabled, and checked
          </MgrCheckbox>
        </div>
      </Demo>

      <Demo id="radio" title="Radio group" component="MgrRadioGroup" detail="The legend is the question; validity is announced once, on the group.">
        <div className="grid-2">
          <MgrRadioGroup value="monthly" legend="Billing period" hint="Change it whenever you like.">
            <MgrRadio value="monthly">Monthly</MgrRadio>
            <MgrRadio value="yearly">Yearly, two months free</MgrRadio>
          </MgrRadioGroup>
          <MgrRadioGroup value="card" legend="Payment method" error="This card expired in April.">
            <MgrRadio value="card">Card ending 4242</MgrRadio>
            <MgrRadio value="transfer">Bank transfer</MgrRadio>
          </MgrRadioGroup>
        </div>
      </Demo>

      <Demo id="upload" title="Upload" component="MgrUpload" detail="A file that does not fit is named with its reason, never dropped in silence.">
        <div className="grid-2">
          <MgrUpload accept="image/png,.pdf" maxSizeMb={5} hint="PNG or PDF, up to 5 MB each" />
          <MgrUpload accept=".csv" multiple hint="CSV files, several at a time" />
        </div>
      </Demo>
    </>
  );
}
