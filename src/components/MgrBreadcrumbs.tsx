import type { HTMLAttributes } from 'react';
import type { BreadcrumbItem } from '../types';
import { cx } from '../internal/cx';

export interface MgrBreadcrumbsProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  items: BreadcrumbItem[];
  label?: string;
}

/**
 * No collapsing. Hiding crumbs behind an ellipsis hides navigation, and a trail
 * that only sometimes shows the middle is a trail nobody trusts: the list wraps
 * instead, and on a narrow screen it scrolls.
 */
export function MgrBreadcrumbs({ items, label = 'Breadcrumb', className, ...rest }: MgrBreadcrumbsProps) {
  return (
    <nav className={cx('mgr-breadcrumbs', className)} aria-label={label} {...rest}>
      <ol className="mgr-breadcrumbs__list">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="mgr-breadcrumbs__item">
              {item.href && !last ? (
                <a className="mgr-breadcrumbs__link" href={item.href}>
                  {item.label}
                </a>
              ) : (
                <span className="mgr-breadcrumbs__text" aria-current={last ? 'page' : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
