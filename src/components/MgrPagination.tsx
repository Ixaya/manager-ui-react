import type { HTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import { MgrSelect } from './MgrSelect';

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

/**
 * A window of page buttons that never lies about where you are: first, last and
 * a run around the current page, with a gap where pages were skipped.
 */
function pageWindow(count: number, current: number): Array<number | 'gap'> {
  if (count <= 7) return Array.from({ length: count }, (_, index) => index + 1);
  const set = new Set<number>([1, count]);
  for (let offset = -1; offset <= 1; offset += 1) {
    const candidate = current + offset;
    if (candidate > 1 && candidate < count) set.add(candidate);
  }
  if (current <= 3) [2, 3, 4].forEach((value) => set.add(value));
  if (current >= count - 2) [count - 1, count - 2, count - 3].forEach((value) => set.add(value));
  const sorted = [...set].filter((value) => value >= 1 && value <= count).sort((a, b) => a - b);
  const result: Array<number | 'gap'> = [];
  let previous = 0;
  for (const value of sorted) {
    if (previous && value - previous > 1) result.push('gap');
    result.push(value);
    previous = value;
  }
  return result;
}

export function MgrPagination({
  page,
  pageSize,
  total,
  pageSizes = [25, 50, 100],
  noun = 'rows',
  label = 'Pagination',
  onPageChange,
  onPageSizeChange,
  className,
  ...rest
}: MgrPaginationProps) {
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  /** The current size is always offered: a control that shows nothing is worse than none. */
  const sizes = Array.from(new Set([...pageSizes, pageSize])).sort((a, b) => a - b);
  const first = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const last = Math.min(page * pageSize, total);

  const go = (next: number): void => {
    const target = Math.min(Math.max(1, next), pageCount);
    if (target !== page) onPageChange?.(target);
  };

  const onSize = (value: string | number | null | undefined): void => {
    if (value === null || value === undefined || value === '') return;
    onPageSizeChange?.(Number(value));
    onPageChange?.(1);
  };

  return (
    <nav className={cx('mgr-pagination', className)} aria-label={label} {...rest}>
      <p className="mgr-pagination__count">
        {total > 0 ? `${first}–${last} of ${total} ${noun}` : `0 ${noun}`}
      </p>

      <div className="mgr-pagination__pages">
        <button
          className="mgr-pagination__step"
          type="button"
          aria-label="Previous page"
          disabled={page <= 1}
          onClick={() => go(page - 1)}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path
              d="M9.5 4 5.5 8l4 4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {pageWindow(pageCount, page).map((entry, index) =>
          entry === 'gap' ? (
            <span key={`gap-${index}`} className="mgr-pagination__gap" aria-hidden="true">
              …
            </span>
          ) : (
            <button
              key={`page-${entry}`}
              className={cx('mgr-pagination__page', entry === page && 'mgr-pagination__page--current')}
              type="button"
              aria-label={`Page ${entry}`}
              aria-current={entry === page ? 'page' : undefined}
              onClick={() => go(entry)}
            >
              {entry}
            </button>
          ),
        )}

        <button
          className="mgr-pagination__step"
          type="button"
          aria-label="Next page"
          disabled={page >= pageCount}
          onClick={() => go(page + 1)}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path
              d="M6.5 4l4 4-4 4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="mgr-pagination__size">
        <MgrSelect value={pageSize} size="sm" aria-label="Rows per page" onChange={onSize}>
          {sizes.map((size) => (
            <option key={size} value={size}>
              {size} per page
            </option>
          ))}
        </MgrSelect>
      </div>

      <p className="mgr-visually-hidden" role="status">
        Page {page} of {pageCount}
      </p>
    </nav>
  );
}
