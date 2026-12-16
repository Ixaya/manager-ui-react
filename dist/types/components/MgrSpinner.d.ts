import type { CSSProperties } from 'react';
import '../styles/parts.css';
import '../styles/MgrSpinner.css';
export interface MgrSpinnerProps {
    /** 'sm' inline next to a label, 'md' inside a panel, 'lg' for a full page. */
    size?: 'sm' | 'md' | 'lg';
    /** Announced to assistive technology. Never a bare "loading" icon. */
    label?: string;
    /** Inside a button the state is already announced by the button: no second status. */
    decorative?: boolean;
    className?: string;
    style?: CSSProperties;
}
/**
 * A ring that says work is happening, and a sentence for whoever cannot see it.
 *
 * The ring is not the information: `role="status"` plus the visually hidden label
 * is. With `decorative` there is no second status, because the control around it
 * already announces its own busy state.
 */
export declare function MgrSpinner({ size, label, decorative, className, style }: MgrSpinnerProps): import("react").JSX.Element;
