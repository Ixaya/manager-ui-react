import type { HTMLAttributes } from 'react';
export interface MgrFormFieldProps extends Omit<HTMLAttributes<HTMLDivElement>, 'id'> {
    label?: string;
    /** Shown under the control, always — a hint that disappears when the field is
        wrong is the moment the person needs it most. */
    hint?: string;
    /** The message to show when the value is not acceptable. Presence = invalid. */
    error?: string | null;
    required?: boolean;
    /** Point at a control that lives outside this component. */
    id?: string;
}
export declare function MgrFormField({ label, hint, error, required, id, className, children, ...rest }: MgrFormFieldProps): import("react").JSX.Element;
