import { type ReactNode } from 'react';
import '../styles/parts.css';
import '../styles/MgrDrawer.css';
export interface MgrDrawerProps {
    title: string;
    description?: string;
    /** 'end' is the side that does not cover the reading edge in a left-to-right UI. */
    side?: 'start' | 'end';
    size?: 'sm' | 'md' | 'lg';
    dismissible?: boolean;
    closeLabel?: string;
    /** `v-model` in Vue: `open` + `onClose`. */
    open?: boolean;
    onClose?: () => void;
    /** Vue's default slot. */
    children?: ReactNode;
    /** Vue's `#footer` slot. */
    footer?: ReactNode;
    className?: string;
}
/**
 * A panel that slides over the page: same focus contract as `MgrModal`, but the
 * page behind stays visible and the panel keeps its own scroll.
 */
export declare function MgrDrawer({ title, description, side, size, dismissible, closeLabel, open, onClose, children, footer, className, }: MgrDrawerProps): import("react").ReactPortal | null;
