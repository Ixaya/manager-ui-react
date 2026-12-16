import type { HTMLAttributes } from 'react';
import type { BadgeTone } from '../types';
import { cx } from '../internal/cx';

export interface MgrBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  /** A dot carries the tone a second time, so it survives greyscale. */
  dot?: boolean;
}

export function MgrBadge({ tone = 'neutral', dot = false, className, children, ...rest }: MgrBadgeProps) {
  return (
    <span className={cx('mgr-badge', `mgr-badge--${tone}`, className)} {...rest}>
      {dot ? <span className="mgr-badge__dot" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
