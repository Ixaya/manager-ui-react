import type { HTMLAttributes } from 'react';
import type { ManagerSession, RestError } from '../types';
export interface MgrSessionListProps extends HTMLAttributes<HTMLDivElement> {
    sessions: ManagerSession[];
    /** Id of the session whose revocation is in flight. */
    revoking?: string | null;
    canRevoke?: boolean;
    state?: 'ready' | 'loading' | 'error' | 'forbidden' | 'empty';
    error?: RestError | null;
    /** Locale for the dates; defaults to the environment's. */
    locale?: string;
    onRevoke?: (id: string) => void;
    onStateAction?: () => void;
}
/**
 * The sessions the account has open, one row per device.
 *
 * Two rules come from the security side, not from the design side: the session
 * this browser is holding is never revocable from here (revoking it would log the
 * person out mid-action, and the honest way to do that is «Sign out»), and every
 * revocation says which device it is about before it is pressed.
 */
export declare function MgrSessionList({ sessions, revoking, canRevoke, state, error, locale, onRevoke, onStateAction, className, ...rest }: MgrSessionListProps): import("react").JSX.Element;
