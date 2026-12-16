import type { ComboboxOption, ControlSize } from '../types';
export interface MgrComboboxHandle {
    focus: () => void;
}
export interface MgrComboboxProps {
    options: ComboboxOption[];
    id?: string;
    name?: string;
    size?: ControlSize;
    placeholder?: string;
    disabled?: boolean;
    invalid?: boolean;
    emptyText?: string;
    /** What the results region is counting, e.g. "customers". */
    resultsNoun?: string;
    value?: string | number | null;
    defaultValue?: string | number;
    onChange?: (value: string | number) => void;
    className?: string;
}
export declare const MgrCombobox: import("react").ForwardRefExoticComponent<MgrComboboxProps & import("react").RefAttributes<MgrComboboxHandle>>;
