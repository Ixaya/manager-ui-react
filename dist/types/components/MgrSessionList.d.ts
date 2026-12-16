import type { ManagerSession, RestError } from '../types';
import '../styles/parts.css';
import '../styles/MgrSessionList.css';
export interface MgrSessionListProps {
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
    className?: string;
}
/**
 * The sessions the account has open, one row per device.
 *
 * Two rules come from the security side, not from the design side: the session
 * this browser is holding is never revocable from here (revoking it would log the
 * person out mid-action, and the honest way to do that is «Sign out»), and every
 * revocation says which device it is about before it is pressed.
 */
export declare function MgrSessionList({ sessions, revoking, canRevoke, state, error, locale, onRevoke, onStateAction, className, }: MgrSessionListProps): import("react").JSX.Element;
