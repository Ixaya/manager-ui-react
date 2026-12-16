import { MgrInput } from './MgrInput';
import { MgrTable, type MgrTableState } from './MgrTable';
import type { ManagerListResponse, SortState, TableColumn } from '../types';
import type { ReactNode } from 'react';
import '../styles/parts.css';
import '../styles/MgrDataTable.css';

export interface MgrDataTableProps {
  result: ManagerListResponse;
  columns: TableColumn[];
  /** Names the table and its pagination for screen readers. */
  label: string;
  rowKey?: string;
  page?: number;
  pageSize?: number;
  sort?: SortState | null;
  state?: MgrTableState;
  /** The search box value, `v-model:search` in Vue. */
  search?: string;
  onSearchChange?: (value: string) => void;
  searchable?: boolean;
  searchLabel?: string;
  searchPlaceholder?: string;
  /** What is being counted: "users", "invoices", "modules". */
  noun?: string;
  density?: 'default' | 'compact';
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  onSortChange?: (sort: SortState) => void;
  onActivate?: (row: Record<string, unknown>) => void;
  onStateAction?: () => void;
  /** Vue's `#actions` slot: controls next to the search box. */
  actions?: ReactNode;
  className?: string;
}

/**
 * The list screen of a Manager module: a search box, the rows, and the footer
 * that says how many there are.
 *
 * It is wired to the shape the API already returns — `{ data, total, filtered }`.
 * `total` ignores the search and `filtered` counts what it matched, so when the
 * two differ the header says so in words: a list that silently shows 12 of 4,000
 * is a list where somebody concludes the data is missing.
 *
 * Paging is the server's: `total` is always passed down, so the table asks
 * instead of sorting one page and lying about it.
 */
export function MgrDataTable({
  result,
  columns,
  label,
  rowKey = 'id',
  page = 1,
  pageSize = 25,
  sort = null,
  state = 'ready',
  search = '',
  onSearchChange,
  searchable = true,
  searchLabel = 'Search',
  searchPlaceholder = 'Search',
  noun = 'rows',
  density = 'default',
  onPageChange,
  onPageSizeChange,
  onSortChange,
  onActivate,
  onStateAction,
  actions,
  className,
}: MgrDataTableProps) {
  const filtered = result.filtered ?? result.data.length;
  const narrowed = result.filtered !== undefined && filtered < result.total;

  const summary = (() => {
    if (state !== 'ready') return '';
    const total = result.total.toLocaleString('en-US');
    if (narrowed) {
      return `Showing ${filtered.toLocaleString('en-US')} of ${total} ${noun}${search ? ` matching “${search}”` : ''}`;
    }
    return `${total} ${noun}`;
  })();

  return (
    <div className={['mgr-data-table', className].filter(Boolean).join(' ')}>
      {(searchable || actions) && (
        <div className="mgr-data-table__head">
          {searchable && (
            <MgrInput
              className="mgr-data-table__search"
              type="search"
              size="sm"
              aria-label={searchLabel}
              placeholder={searchPlaceholder}
              value={search}
              onChange={(value) => {
                onSearchChange?.(value);
                onPageChange?.(1);
              }}
            />
          )}
          {actions && <div className="mgr-data-table__actions">{actions}</div>}
        </div>
      )}

      {summary && (
        <p className="mgr-data-table__summary" role="status">
          {summary}
        </p>
      )}

      <MgrTable
        columns={columns}
        rows={result.data}
        rowKey={rowKey}
        total={result.total}
        page={page}
        pageSize={pageSize}
        sort={sort}
        state={state}
        density={density}
        label={label}
        onPageChange={onPageChange}
        onPageSizeChange={onPageSizeChange}
        onSortChange={onSortChange}
        onActivate={onActivate}
        onStateAction={onStateAction}
      />
    </div>
  );
}
