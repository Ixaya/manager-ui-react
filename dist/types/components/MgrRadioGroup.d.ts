import { type ReactNode } from 'react';
import '../styles/parts.css';
import '../styles/MgrRadioGroup.css';
export interface MgrRadioGroupProps {
    /** The question the radios answer. A group without it is a list of options
        nobody can interpret. */
    legend: string;
    hint?: string;
    error?: string | null;
    name?: string;
    /** `v-model` in Vue: `value` + `onChange`. */
    value?: string | number | null;
    onChange?: (value: string | number) => void;
    disabled?: boolean;
    required?: boolean;
    className?: string;
    children?: ReactNode;
}
/**
 * A `fieldset` with a legend: the question, the options, the hint and the error.
 *
 * Validity and the described-by wiring live here and reach every radio through
 * the group context, so an error is announced once, on the group, instead of on
 * every option.
 */
export declare function MgrRadioGroup({ legend, hint, error, name, value, onChange, disabled, required, className, children, }: MgrRadioGroupProps): import("react").JSX.Element;
