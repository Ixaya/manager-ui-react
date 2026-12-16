import { useState, type ReactNode } from 'react';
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
  type TableColumn,
} from '@ixaya/manager-ui-react';
import { Contents, Label, Section } from '../ui';

const columns: TableColumn[] = [
  { key: 'name', label: 'Customer', sortable: true },
  { key: 'plan', label: 'Plan' },
  { key: 'total', label: 'Open balance', numeric: true, sortable: true },
  { key: 'status', label: 'Status' },
];

const rows = [
  { id: 'c1', name: 'Atlas Logistics', plan: 'Team', total: 18400, status: 'Current' },
  { id: 'c2', name: 'Beltrán & Co.', plan: 'Pro', total: 3200, status: 'Current' },
  { id: 'c3', name: 'Cobalt Studio', plan: 'Pro', total: 0, status: 'Trial' },
];

const contents = [
  { id: 'MgrBadge', label: 'MgrBadge' },
  { id: 'MgrBreadcrumbs', label: 'MgrBreadcrumbs' },
  { id: 'MgrButton', label: 'MgrButton' },
  { id: 'MgrCard', label: 'MgrCard' },
  { id: 'MgrCheckbox', label: 'MgrCheckbox' },
  { id: 'MgrCombobox', label: 'MgrCombobox' },
  { id: 'MgrDataTable', label: 'MgrDataTable' },
  { id: 'MgrDrawer', label: 'MgrDrawer' },
  { id: 'MgrFormField', label: 'MgrFormField' },
  { id: 'MgrInput', label: 'MgrInput' },
  { id: 'MgrMenu', label: 'MgrMenu' },
  { id: 'MgrModal', label: 'MgrModal' },
  { id: 'MgrPagination', label: 'MgrPagination' },
  { id: 'MgrRadioGroup', label: 'MgrRadio + MgrRadioGroup' },
  { id: 'MgrSelect', label: 'MgrSelect' },
  { id: 'MgrSpinner', label: 'MgrSpinner' },
  { id: 'MgrState', label: 'MgrState' },
  { id: 'MgrTable', label: 'MgrTable' },
  { id: 'MgrTabs', label: 'MgrTabs' },
  { id: 'MgrTextarea', label: 'MgrTextarea' },
  { id: 'MgrUpload', label: 'MgrUpload' },
];

export function Substrate(): ReactNode {
  const [modal, setModal] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [page, setPage] = useState(3);
  const [pageSize, setPageSize] = useState(25);
  const [sort, setSort] = useState<{ key: string; direction: 'asc' | 'desc' } | null>({ key: 'name', direction: 'asc' });
  const [tab, setTab] = useState('open');
  const [menuPick, setMenuPick] = useState('nothing yet');
  const [plan, setPlan] = useState<string | number | null>('monthly');
  const [files, setFiles] = useState<string[]>([]);

  return (
    <div className="page" id="top">
      <h1 className="section__title">Substrate</h1>
      <p className="page__intro">
        The atoms and the furniture every Manager screen is built from. Drawn from the same tokens and the same
        stylesheet as the Vue implementation: the class names, the rules and the pixels are one design language.
      </p>
      <Contents items={contents} />

      <Section name="MgrBadge">
        <div className="row">
          <MgrBadge>Draft</MgrBadge>
          <MgrBadge tone="success" dot>
            Enabled
          </MgrBadge>
          <MgrBadge tone="warning" dot>
            Unchecked
          </MgrBadge>
          <MgrBadge tone="danger" dot>
            Invalid
          </MgrBadge>
          <MgrBadge tone="info" dot>
            New
          </MgrBadge>
        </div>
      </Section>

      <Section name="MgrBreadcrumbs">
        <MgrBreadcrumbs
          items={[{ label: 'Modules', href: '#MgrBreadcrumbs' }, { label: 'Billing', href: '#MgrBreadcrumbs' }, { label: 'Invoices' }]}
        />
      </Section>

      <Section name="MgrButton">
        <div className="row">
          <MgrButton>Save changes</MgrButton>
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
        <div className="row">
          <MgrButton block>Save and close</MgrButton>
        </div>
      </Section>

      <Section name="MgrCard">
        <div className="grid-2">
          <MgrCard title="Open balance" subtitle="Last 30 days" actions={<MgrButton size="sm" variant="ghost">Details</MgrButton>}>
            <p className="mono">$ 21 600 MXN</p>
          </MgrCard>
          <MgrCard title="Interactive" interactive footer={<MgrButton size="sm">Open</MgrButton>}>
            <p>A card whose whole surface answers to the pointer, and whose link takes the focus ring.</p>
          </MgrCard>
        </div>
      </Section>

      <Section name="MgrCheckbox">
        <div className="stack">
          <MgrCheckbox defaultChecked>Send a copy of every invoice</MgrCheckbox>
          <MgrCheckbox>Include the credit note</MgrCheckbox>
          <MgrCheckbox indeterminate>Select all invoices on this page</MgrCheckbox>
          <MgrCheckbox disabled>Locked by the contract</MgrCheckbox>
        </div>
      </Section>

      <Section name="MgrCombobox">
        <div className="grid-2">
          <MgrFormField label="Account owner" hint="Filter by typing a name.">
            <MgrCombobox
              options={[
                { value: 1, label: 'Atlas Logistics', hint: 'atlas.example' },
                { value: 2, label: 'Beltrán & Co.', hint: 'beltran.example' },
                { value: 3, label: 'Cobalt Studio' },
                { value: 4, label: 'Delta Foods', disabled: true },
              ]}
              placeholder="Start typing a name"
              resultsNoun="customers"
            />
          </MgrFormField>
          <MgrFormField label="Disabled">
            <MgrCombobox options={[{ value: 1, label: 'Cannot be changed' }]} disabled placeholder="Not editable" />
          </MgrFormField>
        </div>
      </Section>

      <Section name="MgrDataTable">
        <MgrDataTable
          label="Customers"
          noun="customers"
          columns={columns}
          result={{ data: rows, total: 1240, filtered: 3 }}
          page={page}
          pageSize={pageSize}
          sort={sort}
          onPageChange={setPage}
          onPageSizeChange={setPageSize}
          onSortChange={setSort}
          onActivate={(row) => setMenuPick(`row ${String(row.name)}`)}
          actions={<MgrButton size="sm" variant="secondary">Export</MgrButton>}
        />
        <Label>Activated: {menuPick}</Label>
      </Section>

      <Section name="MgrDrawer">
        <div className="row">
          <MgrButton onClick={() => setDrawer(true)}>Open the drawer</MgrButton>
        </div>
        <MgrDrawer
          open={drawer}
          onClose={() => setDrawer(false)}
          title="Filters"
          description="Narrow the list without leaving it."
          footer={
            <>
              <MgrButton variant="ghost" onClick={() => setDrawer(false)}>
                Cancel
              </MgrButton>
              <MgrButton onClick={() => setDrawer(false)}>Apply</MgrButton>
            </>
          }
        >
          <div className="stack">
            <MgrFormField label="Plan">
              <MgrSelect placeholder="Any plan">
                <option value="pro">Pro</option>
                <option value="team">Team</option>
              </MgrSelect>
            </MgrFormField>
            <MgrCheckbox defaultChecked>Only customers with an open balance</MgrCheckbox>
          </div>
        </MgrDrawer>
      </Section>

      <Section name="MgrFormField">
        <div className="grid-2">
          <MgrFormField label="Customer name" hint="As it appears on the invoice." required>
            <MgrInput placeholder="Beltrán & Co." />
          </MgrFormField>
          <MgrFormField label="Billing address" error="Enter an address with an @." required>
            <MgrInput type="email" defaultValue="beltran.example" />
          </MgrFormField>
        </div>
      </Section>

      <Section name="MgrInput">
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
            <MgrInput defaultValue="ATL-9042" readonly />
          </MgrFormField>
          <MgrFormField label="Disabled">
            <MgrInput disabled placeholder="Not editable" />
          </MgrFormField>
          <MgrFormField label="Invalid" error="This does not look like a domain.">
            <MgrInput defaultValue="atlas" />
          </MgrFormField>
        </div>
      </Section>

      <Section name="MgrMenu">
        <div className="row">
          <MgrMenu
            label="Row actions"
            items={[
              { id: 'edit', label: 'Edit' },
              { id: 'duplicate', label: 'Duplicate' },
              { id: 'delete', label: 'Delete', danger: true, separatorBefore: true },
            ]}
            onSelect={setMenuPick}
          />
          <MgrButton variant="ghost" size="sm" onClick={() => setMenuPick('nothing yet')}>
            Reset
          </MgrButton>
          <Label>Picked: {menuPick}</Label>
        </div>
      </Section>

      <Section name="MgrModal">
        <div className="row">
          <MgrButton onClick={() => setModal(true)}>Void invoice</MgrButton>
        </div>
        <MgrModal
          open={modal}
          onClose={() => setModal(false)}
          title="Void invoice INV-1042"
          description="The invoice stops counting towards the balance. This cannot be undone."
          footer={
            <>
              <MgrButton variant="ghost" onClick={() => setModal(false)}>
                Keep it
              </MgrButton>
              <MgrButton variant="danger" onClick={() => setModal(false)}>
                Void it
              </MgrButton>
            </>
          }
        >
          <p>The customer keeps a copy of the original document.</p>
        </MgrModal>
      </Section>

      <Section name="MgrPagination">
        <MgrPagination page={page} pageSize={pageSize} total={1240} onPageChange={setPage} onPageSizeChange={setPageSize} />
      </Section>

      <Section name="MgrRadioGroup" id="mgrradiogroup">
        <MgrRadioGroup legend="Billing period" hint="Change it whenever you like." value={plan} onChange={setPlan}>
          <MgrRadio value="monthly">Monthly</MgrRadio>
          <MgrRadio value="yearly">Yearly, two months free</MgrRadio>
          <MgrRadio value="legacy" disabled>
            Legacy (closed to new customers)
          </MgrRadio>
        </MgrRadioGroup>
      </Section>

      <Section name="MgrSelect">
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
              <option>Not editable</option>
            </MgrSelect>
          </MgrFormField>
        </div>
      </Section>

      <Section name="MgrSpinner">
        <div className="row">
          <MgrSpinner size="sm" label="Loading a row" />
          <MgrSpinner label="Loading the panel" />
          <MgrSpinner size="lg" label="Loading the page" />
        </div>
      </Section>

      <Section name="MgrState">
        <div className="grid-2">
          <MgrState variant="empty" />
          <MgrState variant="loading" />
          <MgrState variant="error" error={{ status: 1, message: 'The invoice was already voided.', httpStatus: 409, error: { class: 'ConflictException' } }} />
          <MgrState variant="forbidden" permission="billing.void" />
        </div>
      </Section>

      <Section name="MgrTable">
        <MgrTable
          label="Customers, local paging"
          columns={columns}
          rows={rows}
          sort={sort}
          onSortChange={setSort}
          onActivate={(row) => setMenuPick(`row ${String(row.name)}`)}
        />
      </Section>

      <Section name="MgrTabs">
        <MgrTabs
          label="Invoice sections"
          tabs={[
            { id: 'open', label: 'Open', badge: 4 },
            { id: 'paid', label: 'Paid', badge: 118 },
            { id: 'void', label: 'Void', disabled: true },
          ]}
          value={tab}
          onChange={setTab}
        >
          {(active) => <p className="mono">Panel for “{active}”. The panel is named by its tab, and the arrow keys move between them.</p>}
        </MgrTabs>
      </Section>

      <Section name="MgrTextarea">
        <div className="grid-2">
          <MgrFormField label="Default">
            <MgrTextarea defaultValue="Please call before 10." rows={3} />
          </MgrFormField>
          <MgrFormField label="With a limit">
            <MgrTextarea defaultValue="Short note." maxlength={120} rows={3} />
          </MgrFormField>
        </div>
      </Section>

      <Section name="MgrUpload">
        <div className="grid-2">
          <MgrFormField label="Contract" hint="PDF, up to 5 MB.">
            <MgrUpload accept=".pdf,application/pdf" maxSizeMb={5} onChange={(list) => setFiles(list.map((file) => file.name))} />
          </MgrFormField>
          <MgrFormField label="Rejected files say why">
            <MgrUpload accept=".pdf" maxSizeMb={1} />
          </MgrFormField>
        </div>
        <Label>Accepted: {files.length > 0 ? files.join(', ') : 'nothing yet'}</Label>
      </Section>
    </div>
  );
}
