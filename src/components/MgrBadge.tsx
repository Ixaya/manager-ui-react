import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../internal/cx';
import type { BadgeTone } from '../types';
import '../styles/parts.css';
import '../styles/MgrBadge.css';

export interface MgrBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  /** A dot carries the tone a second time, so it survives greyscale. */
  dot?: boolean;
  children?: ReactNode;
}

/** A short status word. The tone repeats in the dot so colour is never the only cue. */
export function MgrBadge({ tone = 'neutral', dot = false, className, children, ...rest }: MgrBadgeProps) {
  return (
    <span {...rest} className={cx('mgr-badge', `mgr-badge--${tone}`, className)}>
      {dot && <span className="mgr-badge__dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
