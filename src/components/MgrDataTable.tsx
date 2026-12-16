import type { ReactNode } from 'react';
import type { ManagerListResponse, SortState, TableColumn } from '../types';
import { cx } from '../internal/cx';
import { useControllableState } from '../internal/state';
import { MgrInput } from './MgrInput';
import { MgrTable, type MgrTableCellContext } from './MgrTable';

export interface MgrDataTableProps {
  result: ManagerListResponse;
  columns: TableColumn[];
  /** Names the table and its pagination for screen readers. */
  label: string;
  rowKey?: string;
  page?: number;
  pageSize?: number;
  sort?: SortState | null;
  state?: 'ready' | 'loading' | 'empty' | 'error' | 'forbidden';
  searchable?: boolean;
  searchLabel?: string;
  searchPlaceholder?: string;
  /** What is being counted: "users", "invoices", "modules". */
  noun?: string;
  density?: 'default' | 'compact';
  search?: string;
  defaultSearch?: string;
  onSearchChange?: (search: string) => void;
  actions?: ReactNode;
  renderCell?: (context: MgrTableCellContext) => ReactNode;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  onSortChange?: (sort: SortState) => void;
  onActivate?: (row: Record<string, unknown>) => void;
  onStateAction?: () => void;
  className?: string;
}

/**
 * The list screen of a Manager module: a search box, the rows, and the footer that
 * says how many there are.
 *
 * It is wired to the shape the API already returns — `{ data, total, filtered }`.
 * `total` ignores the search and `filtered` counts what it matched, so when the two
 * differ the header says so in words: a list that silently shows 12 of 4,000 is a
 * list where somebody concludes the data is missing.
 *
 * Paging is the server's: `total` is always passed down, so the table asks instead
 * of sorting one page and lying about it.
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
  searchable = true,
  searchLabel = 'Search',
  searchPlaceholder = 'Search',
  noun = 'rows',
  density = 'default',
  search: searchProp,
  defaultSearch,
  onSearchChange,
  actions,
  renderCell,
  onPageChange,
  onPageSizeChange,
  onSortChange,
  onActivate,
  onStateAction,
  className,
}: MgrDataTableProps) {
  const [search, setSearch] = useControllableState<string>(searchProp, defaultSearch ?? '', onSearchChange);

  const filtered = result.filtered ?? result.data.length;
  const narrowed = result.filtered !== undefined && filtered < result.total;

  const summary =
    state !== 'ready'
      ? ''
      : narrowed
        ? `Showing ${filtered.toLocaleString('en-US')} of ${result.total.toLocaleString('en-US')} ${noun}${
            search ? ` matching “${search}”` : ''
          }`
        : `${result.total.toLocaleString('en-US')} ${noun}`;

  return (
    <div className={cx('mgr-data-table', className)}>
      {searchable || actions ? (
        <div className="mgr-data-table__head">
          {searchable ? (
            <MgrInput
              value={search}
              onChange={(next) => {
                setSearch(next);
                onPageChange?.(1);
              }}
              className="mgr-data-table__search"
              type="search"
              size="sm"
              aria-label={searchLabel}
              placeholder={searchPlaceholder}
            />
          ) : null}
          {actions ? <div className="mgr-data-table__actions">{actions}</div> : null}
        </div>
      ) : null}

      {summary ? (
        <p className="mgr-data-table__summary" role="status">
          {summary}
        </p>
      ) : null}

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
        renderCell={renderCell}
        onPageChange={onPageChange}
        onPageSizeChange={onPageSizeChange}
        onSortChange={onSortChange}
        onActivate={onActivate}
        onStateAction={onStateAction}
      />
    </div>
  );
}
