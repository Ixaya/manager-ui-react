import type { HTMLAttributes, ReactNode } from 'react';
import '../styles/parts.css';
import '../styles/MgrCard.css';
export interface MgrCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    title?: string;
    subtitle?: string;
    /** 'none' when the card holds a table that brings its own padding. */
    padding?: 'none' | 'md';
    /** Turns the whole card into a control: hover, and a focus ring on the link. */
    interactive?: boolean;
    /** Vue's `#header` slot: replaces the built-in title and subtitle. */
    header?: ReactNode;
    /** Vue's `#actions` slot: controls on the right of the header. */
    actions?: ReactNode;
    /** Vue's `#footer` slot: a bar under the body. */
    footer?: ReactNode;
    children?: ReactNode;
}
/**
 * The card every screen is built from.
 *
 * The header exists when a title, a subtitle or a `header`/`actions` slot exists —
 * an empty header bar is a line the eye reads as a mistake.
 */
export declare function MgrCard({ title, subtitle, padding, interactive, header, actions, footer, className, children, ...rest }: MgrCardProps): import("react").JSX.Element;
