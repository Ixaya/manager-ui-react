import { type SelectHTMLAttributes } from 'react';
import type { ControlSize } from '../types';
export interface MgrSelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size' | 'value' | 'defaultValue' | 'onChange'> {
    size?: ControlSize;
    /** Shown as a disabled first option while no value is chosen. */
    placeholder?: string;
    invalid?: boolean;
    value?: string | number | null;
    defaultValue?: string | number;
    onChange?: (value: string) => void;
}
/**
 * A native `<select>`, styled — not a hand-built listbox. The browser gives us
 * keyboard support, type-ahead, the platform picker on a phone and screen-reader
 * behaviour no custom widget matches, for free. A custom select would be a
 * combobox, and `MgrCombobox` is that, for when the list has to be filtered or
 * drawn with more than one line per option.
 */
export declare const MgrSelect: import("react").ForwardRefExoticComponent<MgrSelectProps & import("react").RefAttributes<HTMLSelectElement>>;
