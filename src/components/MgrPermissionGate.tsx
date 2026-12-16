import type { ReactNode } from 'react';
import { MgrState } from './MgrState';
import { usePermissionsGate } from '../internal/permissions';
import '../styles/parts.css';

export interface MgrPermissionGateProps {
  /** One permission, or several. Empty means "anyone signed in". */
  require?: string | string[];
  mode?: 'all' | 'any';
  fallback?: 'hide' | 'state';
  /** Less air when the state sits inside a card. */
  dense?: boolean;
  children?: ReactNode;
}

/**
 * Shows or hides what the person is allowed to see, from the framework's `can()`.
 *
 * `fallback="hide"` for a control or a menu entry — an item you cannot use is
 * noise. `fallback="state"` for a region or a page: there the honest answer is a
 * named permission, not a blank space that looks like a bug.
 *
 * It fails closed. If nothing provided `can()`, the gate hides its content
 * rather than assuming permission, because a control shown by accident is a 403
 * that arrives one click later, with no explanation.
 */
export function MgrPermissionGate({
  require: required = [],
  mode = 'all',
  fallback = 'hide',
  dense = false,
  children,
}: MgrPermissionGateProps) {
  const gate = usePermissionsGate(required, mode);

  if (gate.allowed) return <>{children}</>;
  if (fallback === 'state') return <MgrState variant="forbidden" permission={gate.missing.join(', ')} dense={dense} />;
  return null;
}
