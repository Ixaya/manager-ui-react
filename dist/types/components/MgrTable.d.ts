import type { SortState, TableColumn } from '../types';
import '../styles/parts.css';
import '../styles/MgrTable.css';
export type MgrTableState = 'ready' | 'loading' | 'empty' | 'error' | 'forbidden';
export interface MgrTableProps {
    columns: TableColumn[];
    rows: Array<Record<string, unknown>>;
    /** Unique key of a row. Required for stable focus while paging. */
    rowKey?: string;
    /** Total rows on the server. Omit for client-side sorting and paging. */
    total?: number;
    page?: number;
    pageSize?: number;
    sort?: SortState | null;
    state?: MgrTableState;
    density?: 'default' | 'compact';
    stickyHeader?: boolean;
    /** Names the table for screen readers: "Customers", "Invoices, May". */
    label?: string;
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
 * - `total` set → the table asks and waits: it sorts/pages only what it holds
 *   and announces the change through `onSortChange` / `onPageChange`.
 *
 * The rule is written down because the alternative — a `serverSide` flag easy to
 * forget — is how a table ends up sorting one page of results and lying about it.
 * A cell drawn by the screen is `columns[i].render`, React's equivalent of Vue's
 * `#cell-<key>` slot.
 */
export declare function MgrTable({ columns, rows, rowKey, total, page, pageSize, sort, state, density, stickyHeader, label, onPageChange, onPageSizeChange, onSortChange, onActivate, onStateAction, className, }: MgrTableProps): import("react").JSX.Element;
