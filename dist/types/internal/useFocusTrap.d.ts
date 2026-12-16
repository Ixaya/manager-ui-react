import { type RefObject } from 'react';
/**
 * Keeps keyboard focus inside a floating panel while it is open, and gives it
 * back to whatever opened it when it closes.
 *
 * Why a hook and not a per-component hack: the modal, the drawer and the menu all
 * need the same three promises (focus enters, Tab cannot leave, focus returns),
 * and `aria-modal` alone does not keep Tab inside.
 */
export declare function useFocusTrap(container: RefObject<HTMLElement | null>, active: boolean): void;
