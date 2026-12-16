import { type ReactNode } from 'react';
import type { SortState, TableColumn } from '../types';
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
export declare function MgrTable({ columns, rows, rowKey, total, page, pageSize, sort, state, density, stickyHeader, label, renderCell, onPageChange, onPageSizeChange, onSortChange, onActivate, onStateAction, className, }: MgrTableProps): import("react").JSX.Element;
