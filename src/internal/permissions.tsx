import { createContext, useContext, type ReactNode } from 'react';

/**
 * The framework's `can()`, registered once at the root of the admin. Every
 * `MgrPermissionGate` below it reads from here: a gate never invents its own
 * answer and a screen never passes the permission list down by hand.
 */
export interface PermissionsContext {
  can: (permission: string) => boolean;
}

export const PermissionsContext = createContext<PermissionsContext | null>(null);

/** `providePermissions()` on the Vue side. */
export function PermissionsProvider({
  can,
  children,
}: {
  can: PermissionsContext['can'];
  children?: ReactNode;
}): ReactNode {
  return <PermissionsContext.Provider value={{ can }}>{children}</PermissionsContext.Provider>;
}

export interface GateResult {
  /** `can()` was found; without it a gate cannot say yes. */
  wired: boolean;
  allowed: boolean;
  missing: string[];
}

/**
 * Fails closed: when nothing provided `can()`, the gate hides its content instead
 * of assuming permission. Showing a control because the wiring was missing is how
 * a 403 becomes a mystery.
 */
export function usePermissionsGate(require: string | string[] = [], mode: 'all' | 'any' = 'all'): GateResult {
  const context = useContext(PermissionsContext);
  const wanted = (Array.isArray(require) ? require : [require]).filter(Boolean);

  if (context === null) return { wired: false, allowed: false, missing: wanted };

  const results = wanted.map((permission) => context.can(permission));
  const allowed = wanted.length === 0 ? true : mode === 'any' ? results.some(Boolean) : results.every(Boolean);
  const missing = wanted.filter((permission) => !context.can(permission));

  return { wired: true, allowed, missing };
}
