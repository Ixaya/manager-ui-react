/**
 * An id React can put in `for`/`aria-describedby` and that also works in a CSS
 * selector. `useId()` returns characters (colons, guillemets) that are legal in
 * an id but hostile in `document.querySelector`.
 */
export declare function useControlId(): string;
/**
 * `v-model` on the Vue side, and both idioms on this one: pass `value` and the
 * component is controlled, omit it and it keeps its own state. The setter always
 * reports the new value, so a controlled and an uncontrolled host see the same
 * `onChange` — the same thing `update:modelValue` does in Vue.
 */
export declare function useControllableState<T>(controlled: T | undefined, defaultValue: T, 
/**
 * Bivariant on purpose (the same trick React's own event types use): a
 * component whose model is `string | number | null` accepts a narrower
 * `(value: string) => void` handler without every call site needing a cast.
 */
onChange?: {
    bivarianceHack(value: T): void;
}['bivarianceHack']): readonly [T, (next: T) => void];
