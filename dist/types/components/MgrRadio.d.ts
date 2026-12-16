import type { ReactNode } from 'react';
import '../styles/parts.css';
import '../styles/MgrRadio.css';
export interface MgrRadioProps {
    /** The value this radio puts into the group when chosen. */
    value: string | number;
    disabled?: boolean;
    id?: string;
    className?: string;
    children?: ReactNode;
}
/**
 * One option of an `MgrRadioGroup`. It reads the group instead of carryings its
 * own name, value and validity — a radio outside a group is disabled, because a
 * choice nobody can act on is not an offer.
 */
export declare function MgrRadio({ value, disabled, id, className, children }: MgrRadioProps): import("react").JSX.Element;
