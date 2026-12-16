import { type ReactNode } from 'react';
import type { TabItem } from '../types';
export interface MgrTabsProps {
    tabs: TabItem[];
    /** Names the set of tabs: "Invoice sections", "Settings". */
    label?: string;
    /** The current tab id. Omit to let the component keep it. */
    value?: string;
    defaultValue?: string;
    onChange?: (id: string) => void;
    /** The Vue `#default` slot with `:active`; pass a function to read the active id. */
    children?: ReactNode | ((active: string) => ReactNode);
    className?: string;
}
export declare function MgrTabs({ tabs, label, value: valueProp, defaultValue, onChange, children, className }: MgrTabsProps): import("react").JSX.Element;
