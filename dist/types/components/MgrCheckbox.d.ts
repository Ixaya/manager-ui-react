import { type InputHTMLAttributes, type ReactNode } from 'react';
export interface MgrCheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'checked' | 'defaultChecked' | 'onChange'> {
    /** Neither checked nor unchecked: a parent whose children disagree. */
    indeterminate?: boolean;
    invalid?: boolean;
    checked?: boolean;
    defaultChecked?: boolean;
    onChange?: (checked: boolean) => void;
    children?: ReactNode;
}
export declare const MgrCheckbox: import("react").ForwardRefExoticComponent<MgrCheckboxProps & import("react").RefAttributes<HTMLInputElement>>;
