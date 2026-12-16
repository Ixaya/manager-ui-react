import type { CSSProperties } from 'react';
import { cx } from '../internal/cx';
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

const DIMENSION: Record<NonNullable<MgrSpinnerProps['size']>, string> = {
  sm: 'var(--mgr-size-icon-sm)',
  md: 'var(--mgr-size-icon-lg)',
  lg: 'var(--mgr-size-control-lg)',
};

/**
 * A ring that says work is happening, and a sentence for whoever cannot see it.
 *
 * The ring is not the information: `role="status"` plus the visually hidden label
 * is. With `decorative` there is no second status, because the control around it
 * already announces its own busy state.
 */
export function MgrSpinner({ size = 'md', label = 'Loading', decorative = false, className, style }: MgrSpinnerProps) {
  const dimension = DIMENSION[size];
  return (
    <span className={cx('mgr-spinner', `mgr-spinner--${size}`, className)} role={decorative ? undefined : 'status'} style={style}>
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
      {!decorative && <span className="mgr-visually-hidden">{label}</span>}
    </span>
  );
}
