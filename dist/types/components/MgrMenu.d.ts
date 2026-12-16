import { type ReactNode } from 'react';
import type { MenuItem } from '../types';
export interface MgrMenuProps {
    items: MenuItem[];
    /** Text of the trigger button. Use `trigger` for anything richer. */
    label?: string;
    align?: 'start' | 'end';
    /** Hides the chevron when the trigger is an icon. */
    hideChevron?: boolean;
    trigger?: ReactNode;
    onSelect?: (id: string) => void;
    className?: string;
}
export declare function MgrMenu({ items, label, align, hideChevron, trigger, onSelect, className, }: MgrMenuProps): import("react").JSX.Element;
