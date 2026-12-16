import { createContext, useContext, type ReactNode } from 'react';

export interface PermissionsContext {
  /** The framework's `can()`: does this person hold this permission? */
  can: (permission: string) => boolean;
}

const PermissionsKey = createContext<PermissionsContext | null>(null);

/**
 * Register `can()` once, at the root of the admin, and every `MgrPermissionGate`
 * below it reads from there. A gate never invents its own answer and a screen
 * never passes the permission list down by hand.
 *
 * The Vue package exposes `providePermissions(context)`; React's version of a
 * provider is a component, and that is the only difference.
 */
export function PermissionsProvider(props: { can: (permission: string) => boolean; children: ReactNode }): ReactNode {
  return <PermissionsKey.Provider value={{ can: props.can }}>{props.children}</PermissionsKey.Provider>;
}

/** `null` when nothing provided `can()`: a gate cannot say yes without it. */
export function usePermissions(): PermissionsContext | null {
  return useContext(PermissionsKey);
}

export interface GateResult {
  /** `can()` was found; without it a gate cannot say yes. */
  wired: boolean;
  allowed: boolean;
  missing: string[];
}

/**
 * Fail closed: when nothing provided `can()`, the gate hides its content instead
 * of assuming permission. Showing a control because the wiring was missing is how
 * a 403 becomes a mystery.
 */
export function usePermissionsGate(require_: string | string[], mode: 'all' | 'any' = 'all'): GateResult {
  const context = usePermissions();
  const wanted = (Array.isArray(require_) ? require_ : [require_]).filter(Boolean);

  if (!context) return { wired: false, allowed: false, missing: wanted };
  if (wanted.length === 0) return { wired: true, allowed: true, missing: [] };

  const results = wanted.map((permission) => context.can(permission));
  return {
    wired: true,
    allowed: mode === 'any' ? results.some(Boolean) : results.every(Boolean),
    missing: wanted.filter((permission) => !context.can(permission)),
  };
}
