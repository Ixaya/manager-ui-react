/**
 * A stable, render-safe id for `id` / `htmlFor` / `aria-describedby` wiring.
 *
 * Vue's `useId()` gives `v-0`; React's gives a colon-delimited token. Both are
 * fine in HTML, but only one survives `querySelector('#...')`, so the colons are
 * stripped here once instead of escaped at every call site.
 */
export declare function useMgrId(): string;
