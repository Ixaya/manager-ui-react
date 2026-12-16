import type { CSSProperties, InputHTMLAttributes, ReactNode } from 'react';
import type { ControlSize } from '../types';
import '../styles/parts.css';
import '../styles/MgrInput.css';
type InputType = 'text' | 'email' | 'password' | 'search' | 'tel' | 'url' | 'number' | 'date' | 'time';
export interface MgrInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange' | 'size' | 'prefix' | 'autoComplete' | 'readOnly'> {
    type?: InputType;
    size?: ControlSize;
    /** The value, `v-model` in Vue. `onChange` receives the value, not the event. */
    value?: string | number | null;
    onChange?: (value: string) => void;
    /** Keeps Vue's spelling so the prop is the same word in both implementations. */
    autocomplete?: string;
    /** Keeps Vue's spelling; forwarded to the DOM `readOnly`. */
    readonly?: boolean;
    /** Right-aligned tabular digits: prices, counts, quantities. */
    numeric?: boolean;
    /** Short text or markup inside the box, before the value — Vue's `#prefix` slot. */
    prefix?: ReactNode;
    suffix?: ReactNode;
    invalid?: boolean;
    /** `class` describes the box, as in Vue; everything else goes to the input. */
    className?: string;
    style?: CSSProperties;
}
/**
 * A text box with an optional affix.
 *
 * The focus ring is drawn on the box, not on the inner input, so a prefix or a
 * suffix sits inside the affordance the keyboard user is following. The value is
 * controlled by the parent; without an `onChange` it behaves like a Vue `v-model`
 * with no listener — it shows what it was given and does not invent a value.
 */
export declare function MgrInput({ type, size, id, value, onChange, autocomplete, readonly, numeric, prefix, suffix, invalid, className, style, ...rest }: MgrInputProps): import("react").JSX.Element;
export {};
