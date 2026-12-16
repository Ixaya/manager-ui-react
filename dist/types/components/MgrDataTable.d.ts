import type { ReactNode } from 'react';
import type { ManagerListResponse, SortState, TableColumn } from '../types';
import { type MgrTableCellContext } from './MgrTable';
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
export declare function MgrDataTable({ result, columns, label, rowKey, page, pageSize, sort, state, searchable, searchLabel, searchPlaceholder, noun, density, search: searchProp, defaultSearch, onSearchChange, actions, renderCell, onPageChange, onPageSizeChange, onSortChange, onActivate, onStateAction, className, }: MgrDataTableProps): import("react").JSX.Element;
