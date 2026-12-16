import type { ReactNode } from 'react';
import type { BreadcrumbItem } from '../types';
import '../styles/parts.css';
import '../styles/MgrBreadcrumbs.css';
export interface MgrBreadcrumbsProps {
    items: BreadcrumbItem[];
    label?: string;
    className?: string;
}
/**
 * The trail that says where you are.
 *
 * No collapsing. Hiding crumbs behind an ellipsis hides navigation, and a trail
 * that only sometimes shows the middle is a trail nobody trusts: the list wraps
 * instead, and on a narrow screen it scrolls.
 */
export declare function MgrBreadcrumbs({ items, label, className }: MgrBreadcrumbsProps): ReactNode;
