import type { HTMLAttributes } from 'react';
export interface MgrPaginationProps extends HTMLAttributes<HTMLElement> {
    page: number;
    pageSize: number;
    total: number;
    pageSizes?: number[];
    /** What is being counted, so the live region says "rows", not "items". */
    noun?: string;
    /** Names the pagination landmark. Two paginations on one page need two names. */
    label?: string;
    onPageChange?: (page: number) => void;
    onPageSizeChange?: (size: number) => void;
}
export declare function MgrPagination({ page, pageSize, total, pageSizes, noun, label, onPageChange, onPageSizeChange, className, ...rest }: MgrPaginationProps): import("react").JSX.Element;
