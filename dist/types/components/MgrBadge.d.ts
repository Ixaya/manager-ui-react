import type { HTMLAttributes } from 'react';
import type { BadgeTone } from '../types';
export interface MgrBadgeProps extends HTMLAttributes<HTMLSpanElement> {
    tone?: BadgeTone;
    /** A dot carries the tone a second time, so it survives greyscale. */
    dot?: boolean;
}
export declare function MgrBadge({ tone, dot, className, children, ...rest }: MgrBadgeProps): import("react").JSX.Element;
