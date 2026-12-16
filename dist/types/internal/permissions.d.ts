import { type ReactNode } from 'react';
export interface PermissionsContext {
    /** The framework's `can()`: does this person hold this permission? */
    can: (permission: string) => boolean;
}
/**
 * Register `can()` once, at the root of the admin, and every `MgrPermissionGate`
 * below it reads from there. A gate never invents its own answer and a screen
 * never passes the permission list down by hand.
 *
 * The Vue package exposes `providePermissions(context)`; React's version of a
 * provider is a component, and that is the only difference.
 */
export declare function PermissionsProvider(props: {
    can: (permission: string) => boolean;
    children: ReactNode;
}): ReactNode;
/** `null` when nothing provided `can()`: a gate cannot say yes without it. */
export declare function usePermissions(): PermissionsContext | null;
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
export declare function usePermissionsGate(require_: string | string[], mode?: 'all' | 'any'): GateResult;
