import type { HTMLAttributes } from 'react';
import type { ControlSize } from '../types';
import { cx } from '../internal/cx';

export interface MgrSpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  /** 'sm' inline next to a label, 'md' inside a panel, 'lg' for a full page. */
  size?: ControlSize;
  /** Announced to assistive technology. Never a bare "loading" icon. */
  label?: string;
  /** Inside a button the state is already announced by the button: no second status. */
  decorative?: boolean;
}

const DIMENSION: Record<ControlSize, string> = {
  sm: 'var(--mgr-size-icon-sm)',
  md: 'var(--mgr-size-icon-lg)',
  lg: 'var(--mgr-size-control-lg)',
};

export function MgrSpinner({ size = 'md', label = 'Loading', decorative = false, className, ...rest }: MgrSpinnerProps) {
  const dimension = DIMENSION[size];

  return (
    <span className={cx('mgr-spinner', `mgr-spinner--${size}`, className)} role={decorative ? undefined : 'status'} {...rest}>
      <svg
        className="mgr-spinner__ring"
        width={dimension}
        height={dimension}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="12" cy="12" r="9" stroke="var(--mgr-color-border-subtle)" strokeWidth="2.5" />
        <path d="M21 12a9 9 0 0 0-9-9" stroke="var(--mgr-color-accent-base)" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      {decorative ? null : <span className="mgr-visually-hidden">{label}</span>}
    </span>
  );
}
