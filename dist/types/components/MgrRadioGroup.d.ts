import type { FieldsetHTMLAttributes } from 'react';
export interface MgrRadioGroupProps extends Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, 'onChange' | 'name'> {
    /** The question the radios answer. A group without it is a list of options
        nobody can interpret. */
    legend: string;
    hint?: string;
    error?: string | null;
    name?: string;
    required?: boolean;
    value?: string | number | null;
    defaultValue?: string | number;
    onChange?: (value: string | number) => void;
}
export declare function MgrRadioGroup({ legend, hint, error, name, disabled, required, value: valueProp, defaultValue, onChange, className, children, ...rest }: MgrRadioGroupProps): import("react").JSX.Element;
