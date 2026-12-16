import type { ButtonHTMLAttributes, ReactNode } from 'react';
import type { ButtonVariant, ControlSize } from '../types';
import '../styles/parts.css';
import '../styles/MgrButton.css';
export interface MgrButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
    variant?: ButtonVariant;
    size?: ControlSize;
    type?: 'button' | 'submit' | 'reset';
    /** Fills the row: for the one action that ends a form. */
    block?: boolean;
    /** Square control that holds only an icon — it must carry an aria-label. */
    iconOnly?: boolean;
    loading?: boolean;
    disabled?: boolean;
    children?: ReactNode;
}
/**
 * The one button. Same four variants, same three sizes, same disabled shape as
 * `@ixaya/manager-ui-vue`.
 *
 * A loading button is `aria-busy` and disabled, and its spinner is decorative:
 * the button's own name is the status, and a second "Loading" would talk over it.
 */
export declare function MgrButton({ variant, size, type, block, iconOnly, loading, disabled, className, children, ...rest }: MgrButtonProps): import("react").JSX.Element;
