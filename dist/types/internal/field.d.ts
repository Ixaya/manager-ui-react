/**
 * What a control reads from the `MgrFormField` around it instead of repeating
 * four props. That is what makes validation part of the system: the field owns
 * the label, the hint, the error and the ids that tie them together, so no screen
 * can forget `aria-describedby` — the wiring is not the screen's job.
 *
 * This is `provide(FIELD_KEY, …)` / `inject(FIELD_KEY)` on the Vue side.
 */
export interface FieldContextValue {
    /** Id of the control the label points at. */
    id: string;
    /** Space-separated ids of hint and error text, or undefined. */
    describedBy?: string;
    invalid: boolean;
    required: boolean;
}
export declare const FieldContext: import("react").Context<FieldContextValue | null>;
export declare const FieldProvider: import("react").Provider<FieldContextValue | null>;
export interface FieldBinding {
    /** A field is around: the control does not own its id or its description. */
    present: boolean;
    id: string;
    describedBy?: string;
    invalid: boolean;
    required: boolean;
}
export declare function useField(fallbackId: string): FieldBinding;
