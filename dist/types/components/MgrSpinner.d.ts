import type { HTMLAttributes } from 'react';
import type { ControlSize } from '../types';
export interface MgrSpinnerProps extends HTMLAttributes<HTMLSpanElement> {
    /** 'sm' inline next to a label, 'md' inside a panel, 'lg' for a full page. */
    size?: ControlSize;
    /** Announced to assistive technology. Never a bare "loading" icon. */
    label?: string;
    /** Inside a button the state is already announced by the button: no second status. */
    decorative?: boolean;
}
export declare function MgrSpinner({ size, label, decorative, className, ...rest }: MgrSpinnerProps): import("react").JSX.Element;
