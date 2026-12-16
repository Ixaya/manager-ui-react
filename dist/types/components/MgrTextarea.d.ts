import { type TextareaHTMLAttributes } from 'react';
export interface MgrTextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'defaultValue' | 'onChange' | 'readOnly'> {
    readonly?: boolean;
    invalid?: boolean;
    /** Grow with the content instead of showing a scrollbar inside a form. */
    autoGrow?: boolean;
    /** Spelled as the source API spells it; React's attribute is `maxLength`. */
    maxlength?: number;
    value?: string | null;
    defaultValue?: string;
    onChange?: (value: string) => void;
}
export declare const MgrTextarea: import("react").ForwardRefExoticComponent<MgrTextareaProps & import("react").RefAttributes<HTMLTextAreaElement>>;
