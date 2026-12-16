import { type ReactNode } from 'react';
import '../styles/parts.css';
import '../styles/MgrFormField.css';
export interface MgrFormFieldProps {
    label?: string;
    /** Shown under the control, always — a hint that disappears when the field is
        wrong is the moment the person needs it most. */
    hint?: string;
    /** The message to show when the value is not acceptable. Presence = invalid. */
    error?: string | null;
    required?: boolean;
    /** Point at a control that lives outside this component. */
    id?: string;
    children?: ReactNode;
}
/**
 * The field, not just its decoration: the label, the hint, the error and the ids
 * that tie them to the control.
 *
 * A control inside reads this through `useField()` and inherits `id`,
 * `aria-describedby`, `aria-invalid` and `aria-required`. That is why no screen
 * can forget the wiring — here it is not the screen's job.
 */
export declare function MgrFormField({ label, hint, error, required, id, children }: MgrFormFieldProps): import("react").JSX.Element;
