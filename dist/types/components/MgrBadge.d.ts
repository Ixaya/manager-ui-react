import type { HTMLAttributes, ReactNode } from 'react';
import type { BadgeTone } from '../types';
import '../styles/parts.css';
import '../styles/MgrBadge.css';
export interface MgrBadgeProps extends HTMLAttributes<HTMLSpanElement> {
    tone?: BadgeTone;
    /** A dot carries the tone a second time, so it survives greyscale. */
    dot?: boolean;
    children?: ReactNode;
}
/** A short status word. The tone repeats in the dot so colour is never the only cue. */
export declare function MgrBadge({ tone, dot, className, children, ...rest }: MgrBadgeProps): import("react").JSX.Element;
