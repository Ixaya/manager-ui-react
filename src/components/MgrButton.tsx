import type { ButtonHTMLAttributes } from 'react';
import type { ButtonVariant, ControlSize } from '../types';
import { cx } from '../internal/cx';
import { MgrSpinner } from './MgrSpinner';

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

export function MgrButton({
  variant = 'primary',
  size = 'md',
  type = 'button',
  block = false,
  iconOnly = false,
  loading = false,
  disabled = false,
  className,
  children,
  ...rest
}: MgrButtonProps) {
  return (
    <button
      type={type}
      className={cx(
        'mgr-button',
        `mgr-button--${variant}`,
        size !== 'md' ? `mgr-button--${size}` : null,
        block ? 'mgr-button--block' : null,
        iconOnly ? 'mgr-button--icon' : null,
        className,
      )}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      {...rest}
    >
      {loading ? <MgrSpinner size="sm" decorative className="mgr-button__spinner" /> : null}
      {children}
    </button>
  );
}
