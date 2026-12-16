export interface FieldContextValue {
    /** Id of the control the label points at. */
    id: string;
    /** Space-separated ids of hint and error text, or undefined. */
    describedBy?: string;
    invalid: boolean;
    required: boolean;
}
export declare const FieldContext: import("react").Context<FieldContextValue | null>;
export interface FieldBindings {
    /** True when the control sits inside an MgrFormField. */
    present: boolean;
    id: string;
    describedBy?: string;
    invalid: boolean;
    required: boolean;
}
/**
 * A control reads the field around it instead of repeating four props.
 * That is what makes validation part of the system: `MgrFormField` owns the
 * label, the hint, the error and the ids that tie them together, so no screen
 * can forget `aria-describedby` — the wiring is not the screen's job.
 */
export declare function useField(fallbackId: string): FieldBindings;
