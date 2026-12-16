export interface RadioGroupContextValue {
    name: string;
    value: string | number | null | undefined;
    invalid: boolean;
    describedBy?: string;
    disabled: boolean;
    select: (value: string | number) => void;
}
export declare const RadioGroupContext: import("react").Context<RadioGroupContextValue | null>;
/** A radio reads the group it belongs to: name, value, validity and the setter. */
export declare function useRadioGroupContext(): RadioGroupContextValue | null;
