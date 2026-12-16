import { type ReactNode } from 'react';
import '../styles/parts.css';
import '../styles/MgrModal.css';
export interface MgrModalProps {
    title: string;
    description?: string;
    size?: 'sm' | 'md' | 'lg';
    /** A modal that cannot be dismissed is a modal that traps people. Keep it true. */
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
 * A dialog that behaves: focus enters the panel (not the close button), Tab
 * cannot leave, Escape closes it, focus returns to whatever opened it, and the
 * page behind stops scrolling.
 *
 * `dismissible={false}` removes the close button and the Escape and backdrop
 * exits at once — a dialog that can be dismissed in one path and not another is
 * the worst of both.
 */
export declare function MgrModal({ title, description, size, dismissible, closeLabel, open, onClose, children, footer, className, }: MgrModalProps): import("react").ReactPortal | null;
