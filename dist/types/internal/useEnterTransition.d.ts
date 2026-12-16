export type EnterPhase = 'idle' | 'from' | 'active';
/**
 * Replays the enter half of a Vue `<Transition>` with the very same CSS classes
 * the Vue package ships (`mgr-menu-enter-from`, `mgr-menu-enter-active`, …).
 *
 * It exists so the menu, the modal and the drawer do not start life as a
 * different-looking implementation: the fade and the 4 px lift are the ones in
 * the shared stylesheet, not a second animation written for React.
 *
 * The leave half is not replayed: the panel unmounts and the final state is the
 * same, so only the 90 ms of closing are missing. That difference is declared in
 * the README's parity table.
 */
export declare function useEnterTransition(open: boolean, prefix: string): string;
