import { useState, useRef, type KeyboardEvent, type ReactNode } from 'react';
import type { SortState, StateVariant, TableColumn } from '../types';
import { cx } from '../internal/cx';
import { MgrPagination } from './MgrPagination';
import { MgrState } from './MgrState';

export interface MgrTableCellContext {
  row: Record<string, unknown>;
  column: TableColumn;
  value: unknown;
}

export interface MgrTableProps {
  columns: TableColumn[];
  rows: Record<string, unknown>[];
  /** Unique key of a row. Required for stable focus while paging. */
  rowKey?: string;
  /** Total rows on the server. Omit for client-side sorting and paging. */
  total?: number;
  page?: number;
  pageSize?: number;
  sort?: SortState | null;
  state?: 'ready' | 'loading' | 'empty' | 'error' | 'forbidden';
  density?: 'default' | 'compact';
  stickyHeader?: boolean;
  /** Names the table for screen readers: "Customers", "Invoices, May". */
  label?: string;
  /** The Vue scoped slot `cell-<key>`: return a node for a cell, `undefined` for the default text. */
  renderCell?: (context: MgrTableCellContext) => ReactNode;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  onSortChange?: (sort: SortState) => void;
  onActivate?: (row: Record<string, unknown>) => void;
  onStateAction?: () => void;
  className?: string;
}

/**
 * One table, two modes, decided by one prop.
 *
 * - `total` omitted → the table sorts and pages what it was given (the API
 *   returned everything, or the list is local).
 * - `total` set → the table asks and waits: it sorts/pages only what it holds and
 *   announces the change through `onSortChange` / `onPageChange`.
 *
 * The rule is written down because the alternative — a `serverSide` flag easy to
 * forget — is how a table ends up sorting one page of results and lying about it.
 */
export function MgrTable({
  columns,
  rows,
  rowKey = 'id',
  total,
  page = 1,
  pageSize = 25,
  sort = null,
  state = 'ready',
  density = 'default',
  stickyHeader = true,
  label = '',
  renderCell,
  onPageChange,
  onPageSizeChange,
  onSortChange,
  onActivate,
  onStateAction,
  className,
}: MgrTableProps) {
  const rowElements = useRef<Array<HTMLElement | null>>([]);
  const [focused, setFocused] = useState(0);
  const clientSide = total === undefined;

  const sortedRows = (() => {
    if (!sort || !clientSide) return rows;
    const { key, direction } = sort;
    const factor = direction === 'asc' ? 1 : -1;
    return [...rows].sort((a, b) => {
      const left = a[key];
      const right = b[key];
      if (left === right) return 0;
      if (left === null || left === undefined) return 1;
      if (right === null || right === undefined) return -1;
      if (typeof left === 'number' && typeof right === 'number') return (left - right) * factor;
      return String(left).localeCompare(String(right), undefined, { numeric: true }) * factor;
    });
  })();

  const visibleRows = clientSide ? sortedRows.slice((page - 1) * pageSize, (page - 1) * pageSize + pageSize) : rows;
  const totalRows = total ?? rows.length;

  /** What the body shows when there is nothing to tabulate. */
  const emptyVariant: StateVariant | null =
    state !== 'ready' ? state : visibleRows.length === 0 ? 'empty' : null;

  const showFooter = state !== 'error' && state !== 'forbidden' && totalRows > 0;

  const ariaSort = (column: TableColumn): 'none' | 'ascending' | 'descending' | undefined => {
    if (!column.sortable) return undefined;
    if (sort?.key !== column.key) return 'none';
    return sort.direction === 'asc' ? 'ascending' : 'descending';
  };

  const toggleSort = (column: TableColumn): void => {
    if (!column.sortable) return;
    const direction = sort?.key === column.key && sort.direction === 'asc' ? 'desc' : 'asc';
    onSortChange?.({ key: column.key, direction });
    if (clientSide) onPageChange?.(1);
  };

  const keyOf = (row: Record<string, unknown>, index: number): string | number => {
    const value = row[rowKey];
    return typeof value === 'string' || typeof value === 'number' ? value : index;
  };

  const valueOf = (row: Record<string, unknown>, column: TableColumn): string => {
    if (column.format) return column.format(row);
    const value = row[column.key];
    return value === null || value === undefined ? '' : String(value);
  };

  /** Arrow keys walk the rows; Enter opens the one you are on. */
  const onRowKeydown = (event: KeyboardEvent<HTMLTableRowElement>, index: number, row: Record<string, unknown>): void => {
    const moves: Record<string, number> = { ArrowDown: index + 1, ArrowUp: index - 1 };
    if (event.key in moves) {
      event.preventDefault();
      const next = Math.min(Math.max(0, moves[event.key] ?? index), visibleRows.length - 1);
      setFocused(next);
      rowElements.current[next]?.focus();
      return;
    }
    if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : visibleRows.length - 1;
      setFocused(next);
      rowElements.current[next]?.focus();
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onActivate?.(row);
    }
  };

  return (
    <div className={cx('mgr-table', density === 'compact' && 'mgr-table--compact', className)}>
      <div className="mgr-table__scroll">
        <table className="mgr-table__grid">
          {label ? <caption className="mgr-visually-hidden">{label}</caption> : null}
          <thead className={cx(stickyHeader && 'mgr-table__head--sticky')}>
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={cx('mgr-table__th', (column.align === 'end' || column.numeric) && 'mgr-table__cell--end')}
                  style={column.width ? { width: column.width } : undefined}
                  aria-sort={ariaSort(column)}
                >
                  {column.sortable ? (
                    <button className="mgr-table__sort" type="button" onClick={() => toggleSort(column)}>
                      {column.label}
                      <svg className="mgr-table__arrow" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
                        {sort?.key !== column.key ? (
                          <path
                            d="M6 2.5 9 7H3z"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.3"
                            strokeLinejoin="round"
                          />
                        ) : sort.direction === 'asc' ? (
                          <path d="M6 2.5 9 7H3z" fill="currentColor" />
                        ) : (
                          <path d="M6 9.5 3 5h6z" fill="currentColor" />
                        )}
                      </svg>
                    </button>
                  ) : (
                    column.label
                  )}
                </th>
              ))}
            </tr>
          </thead>

          {emptyVariant === null ? (
            <tbody>
              {visibleRows.map((row, index) => (
                <tr
                  key={keyOf(row, index)}
                  ref={(element) => {
                    rowElements.current[index] = element;
                  }}
                  className="mgr-table__row"
                  tabIndex={focused === index ? 0 : -1}
                  onFocus={() => setFocused(index)}
                  onKeyDown={(event) => onRowKeydown(event, index, row)}
                >
                  {columns.map((column) => {
                    const rendered = renderCell?.({ row, column, value: row[column.key] });
                    return (
                      <td
                        key={column.key}
                        className={cx(
                          'mgr-table__td',
                          (column.align === 'end' || column.numeric) && 'mgr-table__cell--end',
                          column.numeric && 'mgr-table__cell--numeric',
                        )}
                      >
                        {rendered !== undefined ? rendered : valueOf(row, column)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          ) : (
            <tbody>
              <tr>
                <td colSpan={columns.length} className="mgr-table__state">
                  <MgrState variant={emptyVariant} dense onAction={onStateAction} />
                </td>
              </tr>
            </tbody>
          )}
        </table>
      </div>

      {showFooter ? (
        <MgrPagination
          page={page}
          pageSize={pageSize}
          total={totalRows}
          label={label ? `Pagination for ${label}` : 'Pagination'}
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
        />
      ) : null}
    </div>
  );
}
