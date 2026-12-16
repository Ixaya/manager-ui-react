import { type ReactNode } from 'react';
import type { ControlSize } from '../types';
export interface MgrDrawerProps {
    title: string;
    description?: string;
    /** 'end' is the side that does not cover the reading edge in a left-to-right UI. */
    side?: 'start' | 'end';
    size?: ControlSize;
    dismissible?: boolean;
    closeLabel?: string;
    open?: boolean;
    onClose?: () => void;
    footer?: ReactNode;
    children?: ReactNode;
}
export declare function MgrDrawer({ title, description, side, size, dismissible, closeLabel, open, onClose, footer, children, }: MgrDrawerProps): import("react").ReactPortal | null;
