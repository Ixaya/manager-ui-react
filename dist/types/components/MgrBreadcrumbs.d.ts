import type { HTMLAttributes } from 'react';
import type { BreadcrumbItem } from '../types';
export interface MgrBreadcrumbsProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
    items: BreadcrumbItem[];
    label?: string;
}
/**
 * No collapsing. Hiding crumbs behind an ellipsis hides navigation, and a trail
 * that only sometimes shows the middle is a trail nobody trusts: the list wraps
 * instead, and on a narrow screen it scrolls.
 */
export declare function MgrBreadcrumbs({ items, label, className, ...rest }: MgrBreadcrumbsProps): import("react").JSX.Element;
