import { type ReactNode } from 'react';
import type { TabItem } from '../types';
import '../styles/parts.css';
import '../styles/MgrTabs.css';
export interface MgrTabsProps {
    tabs: TabItem[];
    /** The active tab id, `v-model` in Vue. */
    value: string;
    onChange?: (id: string) => void;
    /** Names the set of tabs: "Invoice sections", "Settings". */
    label?: string;
    className?: string;
    /** Vue's default slot, with `active` in `MgrTabs`'s own slot scope. */
    children?: ReactNode | ((active: string) => ReactNode);
}
/**
 * A tab list with automatic activation, as the ARIA practices recommend for
 * panels that are cheap to render.
 *
 * Arrow keys move between enabled tabs and wrap; Home and End jump to the ends;
 * only the active tab is in the tab order, so Tab leaves the widget instead of
 * walking through every label.
 */
export declare function MgrTabs({ tabs, value, onChange, label, className, children }: MgrTabsProps): import("react").JSX.Element;
