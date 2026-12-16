import type { ButtonHTMLAttributes } from 'react';
import type { ButtonVariant, ControlSize } from '../types';
export interface MgrButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
    variant?: ButtonVariant;
    size?: ControlSize;
    type?: 'button' | 'submit' | 'reset';
    /** Fills the row: for the one action that ends a form. */
    block?: boolean;
    /** Square control that holds only an icon — it must carry an aria-label. */
    iconOnly?: boolean;
    loading?: boolean;
}
export declare function MgrButton({ variant, size, type, block, iconOnly, loading, disabled, className, children, ...rest }: MgrButtonProps): import("react").JSX.Element;
