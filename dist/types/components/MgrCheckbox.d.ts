import { type ReactNode } from 'react';
import '../styles/parts.css';
import '../styles/MgrCheckbox.css';
export interface MgrCheckboxProps {
    id?: string;
    name?: string;
    value?: string;
    /** `v-model` in Vue: `checked` + `onChange(next)`. */
    checked?: boolean;
    onChange?: (checked: boolean) => void;
    disabled?: boolean;
    invalid?: boolean;
    /** Neither checked nor unchecked: a parent whose children disagree. */
    indeterminate?: boolean;
    className?: string;
    children?: ReactNode;
}
/**
 * A checkbox whose painting is ours and whose behaviour is the browser's.
 *
 * The native input stays in the accessibility tree with its real keyboard
 * behaviour; only the box, the tick and the dash are drawn. The browser has no
 * `indeterminate` attribute, so it is set on the element the same way Vue does.
 */
export declare function MgrCheckbox({ id, name, value, checked, onChange, disabled, invalid, indeterminate, className, children, }: MgrCheckboxProps): import("react").JSX.Element;
