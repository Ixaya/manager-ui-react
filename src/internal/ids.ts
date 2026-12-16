import { useId } from 'react';

/** Ids React hands out carry characters that are invalid in a CSS selector. */
const UNSAFE = /[^A-Za-z0-9_-]/g;

/**
 * A stable, render-safe id for `id` / `htmlFor` / `aria-describedby` wiring.
 *
 * Vue's `useId()` gives `v-0`; React's gives a colon-delimited token. Both are
 * fine in HTML, but only one survives `querySelector('#...')`, so the colons are
 * stripped here once instead of escaped at every call site.
 */
export function useMgrId(): string {
  return `mgr-${useId().replace(UNSAFE, '')}`;
}
