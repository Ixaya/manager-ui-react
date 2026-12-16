import type { ReactNode } from 'react';
import type { RestError, StateVariant } from '../types';
import '../styles/parts.css';
import '../styles/MgrState.css';
export interface MgrStateProps {
    variant: StateVariant;
    /** Defaults are per variant; override when the screen knows more. */
    title?: string;
    description?: string;
    actionLabel?: string;
    /** The envelope from a failed request, when the screen has one. */
    error?: RestError | null;
    /** The permission the caller lacks, for `forbidden`. */
    permission?: string;
    /** Inside a table or a card: less air, no page-sized heading. */
    dense?: boolean;
    /** Turn the retry button off when the screen offers its own recovery. */
    showAction?: boolean;
    onAction?: () => void;
    className?: string;
    children?: ReactNode;
}
/**
 * The four states of a Manager screen, in the component rather than in each page.
 *
 * `error` renders the framework's REST error contract: `message` is the specific
 * sentence, the diagnostics under `error` are shown once in small type for
 * whoever has to file the bug. Nothing here can print `[object Object]`, and a
 * suppressed 5xx — which arrives with no diagnostics at all — still reads as a
 * sentence instead of a blank panel.
 */
export declare function MgrState({ variant, title, description, actionLabel, error, permission, dense, showAction, onAction, className, children, }: MgrStateProps): import("react").JSX.Element;
