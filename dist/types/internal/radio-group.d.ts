/**
 * What `MgrRadio` reads from the `MgrRadioGroup` around it: the group owns the
 * name, the value, the invalid state and the description ids, so a radio inside
 * one cannot forget them.
 */
export interface RadioGroupContextValue {
    name: string;
    value: string | number | null | undefined;
    invalid: boolean;
    describedBy?: string;
    select: (value: string | number) => void;
}
export declare const RadioGroupContext: import("react").Context<RadioGroupContextValue | null>;
export declare function useRadioGroup(): RadioGroupContextValue | null;
