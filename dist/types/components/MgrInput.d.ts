import { type InputHTMLAttributes, type ReactNode } from 'react';
import type { ControlSize } from '../types';
export interface MgrInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'prefix' | 'value' | 'defaultValue' | 'onChange' | 'readOnly'> {
    type?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'url' | 'number' | 'date' | 'time';
    size?: ControlSize;
    /** Spelled as the source API spells it; React's attribute is `autoComplete`. */
    autocomplete?: string;
    readonly?: boolean;
    invalid?: boolean;
    /** Right-aligned tabular digits: prices, counts, quantities. */
    numeric?: boolean;
    /** Short text inside the box, before the value (a currency sign, an `@…`). */
    prefix?: string;
    suffix?: string;
    value?: string | number | null;
    defaultValue?: string | number;
    onChange?: (value: string) => void;
    /** Replaces the prefix/suffix text when a glyph is needed. */
    prefixNode?: ReactNode;
    suffixNode?: ReactNode;
}
export declare const MgrInput: import("react").ForwardRefExoticComponent<MgrInputProps & import("react").RefAttributes<HTMLInputElement>>;
