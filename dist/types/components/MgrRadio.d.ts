import type { InputHTMLAttributes, ReactNode } from 'react';
export interface MgrRadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'checked' | 'onChange'> {
    /** The value this radio puts into the group when chosen. */
    value: string | number;
    disabled?: boolean;
    id?: string;
    children?: ReactNode;
}
export declare function MgrRadio({ value, disabled, id, className, children, ...rest }: MgrRadioProps): import("react").JSX.Element;
