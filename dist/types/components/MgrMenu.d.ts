import { type ReactNode } from 'react';
import type { MenuItem } from '../types';
import '../styles/parts.css';
import '../styles/MgrMenu.css';
export interface MgrMenuProps {
    items: MenuItem[];
    /** Text of the trigger button. Use the `trigger` prop for anything richer. */
    label?: string;
    /** Vue's `#trigger` slot. */
    trigger?: ReactNode;
    align?: 'start' | 'end';
    /** Hides the chevron when the trigger is an icon. */
    hideChevron?: boolean;
    onSelect?: (id: string) => void;
    className?: string;
}
/**
 * A menu button with roving focus.
 *
 * Down, Enter and Space open it and land on the first item; Up opens it and lands
 * on the last; Escape closes it and gives focus back to the trigger, because a
 * menu that keeps focus when it disappears leaves the keyboard user nowhere.
 */
export declare function MgrMenu({ items, label, trigger, align, hideChevron, onSelect, className, }: MgrMenuProps): import("react").JSX.Element;
