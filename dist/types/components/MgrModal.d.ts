import { type ReactNode } from 'react';
import type { ControlSize } from '../types';
export interface MgrModalProps {
    title: string;
    description?: string;
    size?: ControlSize;
    /** A modal that cannot be dismissed is a modal that traps people. Keep it true. */
    dismissible?: boolean;
    closeLabel?: string;
    /** Replaces `v-model`: the host owns whether the dialog is up. */
    open?: boolean;
    onClose?: () => void;
    footer?: ReactNode;
    children?: ReactNode;
}
export declare function MgrModal({ title, description, size, dismissible, closeLabel, open, onClose, footer, children, }: MgrModalProps): import("react").ReactPortal | null;
