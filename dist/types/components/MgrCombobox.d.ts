import { type Ref } from 'react';
import type { ComboboxOption, ControlSize } from '../types';
import '../styles/parts.css';
import '../styles/MgrCombobox.css';
export interface MgrComboboxHandle {
    /** Vue's `defineExpose({ focus })`. */
    focus: () => void;
}
export interface MgrComboboxProps {
    options: ComboboxOption[];
    id?: string;
    name?: string;
    size?: ControlSize;
    placeholder?: string;
    /** The value, `v-model` in Vue. `onChange` receives the value, not the event. */
    value?: string | number | null;
    onChange?: (value: string | number | null) => void;
    disabled?: boolean;
    invalid?: boolean;
    emptyText?: string;
    /** What the results region is counting, e.g. "customers". */
    resultsNoun?: string;
    className?: string;
    ref?: Ref<MgrComboboxHandle>;
}
/**
 * A list you can type into, with the whole keyboard contract.
 *
 * The input is the combobox (`aria-expanded`, `aria-controls`,
 * `aria-activedescendant`); focus never leaves it while the list is open, so
 * typing keeps working and Escape returns the value that was there. Disabled
 * options are skipped by the arrows, not by the eye.
 */
export declare function MgrCombobox({ options, id, name, size, placeholder, value, onChange, disabled, invalid, emptyText, resultsNoun, className, ref, }: MgrComboboxProps): import("react").JSX.Element;
