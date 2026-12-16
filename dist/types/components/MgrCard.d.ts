import type { HTMLAttributes, ReactNode } from 'react';
export interface MgrCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    title?: string;
    subtitle?: string;
    /** 'none' when the card holds a table that brings its own padding. */
    padding?: 'none' | 'md';
    /** Turns the whole card into a control: hover, and a focus ring on the link. */
    interactive?: boolean;
    /** Replaces the title/subtitle block. */
    header?: ReactNode;
    actions?: ReactNode;
    footer?: ReactNode;
}
export declare function MgrCard({ title, subtitle, padding, interactive, header, actions, footer, className, children, ...rest }: MgrCardProps): import("react").JSX.Element;
