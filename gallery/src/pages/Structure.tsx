import { useState } from 'react';
import {
  MgrBreadcrumbs,
  MgrButton,
  MgrCard,
  MgrDrawer,
  MgrMenu,
  MgrModal,
  MgrPagination,
  MgrTable,
  MgrTabs,
  type SortState,
  type TableColumn,
} from '@ixaya/manager-ui-react';
import { Demo } from '../demo';

const COLUMNS: TableColumn[] = [
  { key: 'name', label: 'Customer', sortable: true },
  { key: 'city', label: 'City' },
  { key: 'total', label: 'Billed', numeric: true, align: 'end', sortable: true },
  {
    key: 'state',
    label: 'State',
    render: (row) => (
      <span className={row.state === 'paid' ? 'mgr-badge mgr-badge--success' : 'mgr-badge mgr-badge--warning'}>
        {String(row.state)}
      </span>
    ),
  },
];

const ROWS = [
  { id: 1, name: 'Alkimia', city: 'Monterrey', total: 12400, state: 'paid' },
  { id: 2, name: 'Ridivi', city: 'Madrid', total: 3980, state: 'pending' },
  { id: 3, name: 'Cobalt Studio', city: 'Austin', total: 1120, state: 'paid' },
];

export function StructurePage() {
  const [sort, setSort] = useState<SortState | null>({ key: 'name', direction: 'asc' });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);
  const [tab, setTab] = useState('general');
  const [modal, setModal] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [chosen, setChosen] = useState('none');

  return (
    <>
      <Demo id="table" title="Table" component="MgrTable" detail="One prop decides who sorts: without `total` the table sorts and pages what it holds; with it, it asks." wide>
        <MgrTable
          label="Customers"
          columns={COLUMNS}
          rows={ROWS}
          total={ROWS.length}
          page={page}
          pageSize={pageSize}
          sort={sort}
          onSortChange={setSort}
          onPageChange={setPage}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setPage(1);
          }}
          onActivate={(row) => setChosen(String(row.name))}
        />
        <p className="demo__detail">Activated row: {chosen}</p>
      </Demo>

      <Demo id="card" title="Card" component="MgrCard" detail="The header exists when there is something to put in it." wide>
        <div className="grid-2">
          <MgrCard title="Customer" subtitle="Alkimia · Monterrey" actions={<MgrButton size="sm" variant="ghost">Edit</MgrButton>}>
            <p className="demo__detail">Billed 12,400 MXN this quarter.</p>
          </MgrCard>
          <MgrCard padding="none" footer={<MgrButton size="sm">Save</MgrButton>}>
            <MgrTable label="Recent invoices" columns={COLUMNS.slice(0, 2)} rows={ROWS.slice(0, 2)} total={2} />
          </MgrCard>
        </div>
      </Demo>

      <Demo id="tabs" title="Tabs" component="MgrTabs" detail="Arrow keys move between tabs and wrap; only the current tab is in the tab order." wide>
        <MgrTabs
          label="Settings"
          value={tab}
          onChange={setTab}
          tabs={[
            { id: 'general', label: 'General' },
            { id: 'members', label: 'Members', badge: 4 },
            { id: 'billing', label: 'Billing', disabled: true },
          ]}
        >
          {(active) => <p className="demo__detail">Panel for {active}.</p>}
        </MgrTabs>
      </Demo>

      <Demo id="pagination" title="Pagination" component="MgrPagination" detail="First, last and a run around the current page, with a gap where pages were skipped." wide>
        <MgrPagination
          page={page}
          pageSize={pageSize}
          total={4000}
          onPageChange={setPage}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setPage(1);
          }}
        />
      </Demo>

      <Demo id="menu" title="Menu" component="MgrMenu" detail={`Last action chosen: ${chosen}. Escape returns focus to the trigger.`}>
        <MgrMenu
          label="Actions"
          onSelect={setChosen}
          items={[
            { id: 'edit', label: 'Edit customer' },
            { id: 'duplicate', label: 'Duplicate' },
            { id: 'invite', label: 'Invite to the portal', disabled: true },
            { id: 'delete', label: 'Delete customer', danger: true, separatorBefore: true },
          ]}
        />
        <MgrMenu label="Aligned to the end" align="end" items={[{ id: 'a', label: 'Export CSV' }]} />
      </Demo>

      <Demo id="breadcrumbs" title="Breadcrumbs" component="MgrBreadcrumbs" detail="No collapsing: the trail wraps instead of hiding where you came from.">
        <MgrBreadcrumbs
          items={[{ label: 'Customers', href: '#' }, { label: 'Alkimia', href: '#' }, { label: 'Invoices' }]}
        />
      </Demo>

      <Demo id="modal" title="Modal" component="MgrModal" detail="Focus enters the panel, Tab cannot leave, Escape closes it, focus returns.">
        <MgrButton onClick={() => setModal(true)}>Delete customer</MgrButton>
        <MgrModal
          open={modal}
          onClose={() => setModal(false)}
          title="Delete customer"
          description="This cannot be undone. Invoices stay in the ledger."
          size="sm"
          footer={
            <>
              <MgrButton variant="ghost" size="sm" onClick={() => setModal(false)}>
                Cancel
              </MgrButton>
              <MgrButton variant="danger" size="sm" onClick={() => setModal(false)}>
                Delete
              </MgrButton>
            </>
          }
        >
          <p className="demo__detail">Deleting Alkimia revokes its portal access immediately.</p>
        </MgrModal>
      </Demo>

      <Demo id="drawer" title="Drawer" component="MgrDrawer" detail="The same focus contract, with the page still visible behind.">
        <MgrButton variant="secondary" onClick={() => setDrawer(true)}>
          Open filters
        </MgrButton>
        <MgrDrawer open={drawer} onClose={() => setDrawer(false)} title="Filters" description="Narrow the list before exporting." side="end">
          <p className="demo__detail">Every filter is applied to the query, not to the page of results.</p>
        </MgrDrawer>
      </Demo>
    </>
  );
}
