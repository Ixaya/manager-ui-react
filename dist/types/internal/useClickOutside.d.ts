import { type RefObject } from 'react';
/**
 * Calls `handler` when a pointer press lands outside `root` and outside `exclude`
 * (normally the trigger, which has its own toggle behaviour). Used by the menu
 * and the combobox so a click anywhere else closes them.
 */
export declare function useClickOutside(root: RefObject<HTMLElement | null>, active: boolean, handler: () => void, exclude?: RefObject<HTMLElement | null>): void;
