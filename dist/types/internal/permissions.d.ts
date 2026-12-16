import { type ReactNode } from 'react';
/**
 * The framework's `can()`, registered once at the root of the admin. Every
 * `MgrPermissionGate` below it reads from here: a gate never invents its own
 * answer and a screen never passes the permission list down by hand.
 */
export interface PermissionsContext {
    can: (permission: string) => boolean;
}
export declare const PermissionsContext: import("react").Context<PermissionsContext | null>;
/** `providePermissions()` on the Vue side. */
export declare function PermissionsProvider({ can, children, }: {
    can: PermissionsContext['can'];
    children?: ReactNode;
}): ReactNode;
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
export declare function usePermissionsGate(require?: string | string[], mode?: 'all' | 'any'): GateResult;
