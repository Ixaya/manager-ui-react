import { type TextareaHTMLAttributes } from 'react';
import '../styles/parts.css';
import '../styles/MgrTextarea.css';
export interface MgrTextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'onChange' | 'maxLength' | 'readOnly'> {
    /** The value, `v-model` in Vue. `onChange` receives the value, not the event. */
    value?: string | null;
    onChange?: (value: string) => void;
    /** Keeps Vue's spelling so the prop is the same word in both implementations. */
    maxlength?: number;
    /** Keeps Vue's spelling; forwarded to the DOM `readOnly`. */
    readonly?: boolean;
    invalid?: boolean;
    /** Grow with the content instead of showing a scrollbar inside a form. */
    autoGrow?: boolean;
}
/**
 * A multi-line field, with the counter drawn as decoration.
 *
 * `maxlength` is what a screen reader announces; the counter is `aria-hidden`
 * on purpose, because a live region firing on every keystroke talks over the
 * person typing.
 */
export declare function MgrTextarea({ id, value, onChange, rows, maxlength, readonly, invalid, autoGrow, className, ...rest }: MgrTextareaProps): import("react").JSX.Element;
