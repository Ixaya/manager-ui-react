import { useState, type ReactNode } from 'react';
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

const owners: ComboboxOption[] = [
  { value: 1, label: 'Atlas Logistics', hint: 'atlas.example' },
  { value: 2, label: 'Beltrán & Co.', hint: 'beltran.example' },
  { value: 3, label: 'Cobalt Studio' },
  { value: 4, label: 'Delta Foods', disabled: true },
  { value: 5, label: 'Farol Energy' },
];

/**
 * The reference form. It is the same composition the Vue gallery renders at
 * `#/form-field` — same fields, same words, same order — so the two screenshots
 * and the two DOMs can be compared without anybody having to remember what the
 * other implementation looked like.
 */
export function Forms(): ReactNode {
  const [form, setForm] = useState({
    company: '',
    email: '',
    country: null as string | null,
    owner: null as number | null,
    amount: '',
    plan: 'monthly' as string | number | null,
    notify: true,
    note: '',
  });
  const [errors, setErrors] = useState<Record<string, string | null>>({ company: null, email: null, amount: null });
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [files, setFiles] = useState<string[]>([]);

  const validate = (): boolean => {
    const next = {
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
  };

  const save = (): void => {
    setSubmitted(true);
    if (!validate()) return;
    setSaving(true);
    window.setTimeout(() => setSaving(false), 900);
  };

  const field = (key: 'company' | 'email' | 'amount') => (submitted ? errors[key] ?? null : null);

  return (
    <div className="page" id="top">
      <h1 className="section__title">The form</h1>
      <p className="page__intro">
        One form, built twice: this page and the Vue gallery&apos;s <span className="mono">#/form-field</span> render the
        same fields with the same words. Compare it with <a href="#parity">Parity</a>, side by side.
      </p>

      <section className="section" id="form-field">
        <form
          className="form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            save();
          }}
        >
          <div className="form__grid">
            <MgrFormField label="Customer name" required error={field('company')} hint="As it appears on the invoice.">
              <MgrInput value={form.company} onChange={(company) => setForm({ ...form, company })} placeholder="Beltrán & Co." />
            </MgrFormField>

            <MgrFormField label="Billing address" required error={field('email')} hint="Only used for invoices.">
              <MgrInput
                value={form.email}
                onChange={(email) => setForm({ ...form, email })}
                type="email"
                placeholder="billing@example.com"
              />
            </MgrFormField>

            <MgrFormField label="Country" hint="Decides the tax rules.">
              <MgrSelect value={form.country} onChange={(country) => setForm({ ...form, country })} placeholder="Choose one">
                <option value="mx">Mexico</option>
                <option value="us">United States</option>
                <option value="es">Spain</option>
              </MgrSelect>
            </MgrFormField>

            <MgrFormField label="Account owner" hint="Who answers when they call.">
              <MgrCombobox
                value={form.owner}
                onChange={(owner) => setForm({ ...form, owner: owner as number })}
                options={owners}
                placeholder="Start typing a name"
                resultsNoun="customers"
              />
            </MgrFormField>

            <MgrFormField label="Monthly amount" error={field('amount')} hint="In Mexican pesos.">
              <MgrInput
                value={form.amount}
                onChange={(amount) => setForm({ ...form, amount })}
                numeric
                prefix="$"
                placeholder="0.00"
              />
            </MgrFormField>

            <MgrFormField label="Contract" hint="PDF, up to 5 MB.">
              <MgrUpload
                accept=".pdf,application/pdf"
                maxSizeMb={5}
                onChange={(list) => setFiles([...files, ...list.map((file) => file.name)])}
              />
            </MgrFormField>
          </div>

          <MgrRadioGroup
            value={form.plan}
            onChange={(plan) => setForm({ ...form, plan })}
            legend="Billing period"
            hint="Change it whenever you like."
          >
            <MgrRadio value="monthly">Monthly</MgrRadio>
            <MgrRadio value="yearly">Yearly, two months free</MgrRadio>
          </MgrRadioGroup>

          <MgrCheckbox checked={form.notify} onChange={(notify) => setForm({ ...form, notify })}>
            Send the customer a copy of every invoice
          </MgrCheckbox>

          <MgrFormField label="Internal note">
            <MgrTextarea
              value={form.note}
              onChange={(note) => setForm({ ...form, note })}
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
      </section>
    </div>
  );
}
