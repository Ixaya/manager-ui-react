import { useCallback, useId, useState } from 'react';

/**
 * An id React can put in `for`/`aria-describedby` and that also works in a CSS
 * selector. `useId()` returns characters (colons, guillemets) that are legal in
 * an id but hostile in `document.querySelector`.
 */
export function useControlId(): string {
  const raw = useId();
  return `mgr-${raw.replace(/[^a-zA-Z0-9_-]/g, '')}`;
}

/**
 * `v-model` on the Vue side, and both idioms on this one: pass `value` and the
 * component is controlled, omit it and it keeps its own state. The setter always
 * reports the new value, so a controlled and an uncontrolled host see the same
 * `onChange` — the same thing `update:modelValue` does in Vue.
 */
export function useControllableState<T>(
  controlled: T | undefined,
  defaultValue: T,
  /**
   * Bivariant on purpose (the same trick React's own event types use): a
   * component whose model is `string | number | null` accepts a narrower
   * `(value: string) => void` handler without every call site needing a cast.
   */
  onChange?: { bivarianceHack(value: T): void }['bivarianceHack'],
): readonly [T, (next: T) => void] {
  const [internal, setInternal] = useState<T>(defaultValue);
  const isControlled = controlled !== undefined;
  const value = isControlled ? (controlled as T) : internal;

  const setValue = useCallback(
    (next: T) => {
      if (!isControlled) setInternal(next);
      onChange?.(next);
    },
    [isControlled, onChange],
  );

  return [value, setValue] as const;
}
