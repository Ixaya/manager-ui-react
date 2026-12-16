import type { ReactNode, SelectHTMLAttributes } from 'react';
import type { ControlSize } from '../types';
import '../styles/parts.css';
import '../styles/MgrSelect.css';
export interface MgrSelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'value' | 'onChange' | 'size'> {
    size?: ControlSize;
    /** The value, `v-model` in Vue. `onChange` receives the value, not the event. */
    value?: string | number | null;
    onChange?: (value: string) => void;
    /** Shown as a disabled first option while no value is chosen. */
    placeholder?: string;
    invalid?: boolean;
    /** The `<option>` elements, exactly as in Vue. */
    children?: ReactNode;
}
/**
 * A native `<select>`, styled — not a hand-built listbox.
 *
 * Why: the browser gives us keyboard support, type-ahead, the platform picker on
 * a phone and screen-reader behaviour that no custom widget matches, for free.
 * A custom select would be a combobox, and we already ship one (`MgrCombobox`)
 * for when the list has to be filtered or drawn with more than one line per
 * option.
 */
export declare function MgrSelect({ id, name, size, value, onChange, placeholder, disabled, invalid, required, className, children, ...rest }: MgrSelectProps): import("react").JSX.Element;
