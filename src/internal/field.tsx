import { createContext, useContext } from 'react';

/**
 * What a control reads from the `MgrFormField` around it instead of repeating
 * four props. That is what makes validation part of the system: the field owns
 * the label, the hint, the error and the ids that tie them together, so no screen
 * can forget `aria-describedby` — the wiring is not the screen's job.
 *
 * This is `provide(FIELD_KEY, …)` / `inject(FIELD_KEY)` on the Vue side.
 */
export interface FieldContextValue {
  /** Id of the control the label points at. */
  id: string;
  /** Space-separated ids of hint and error text, or undefined. */
  describedBy?: string;
  invalid: boolean;
  required: boolean;
}

export const FieldContext = createContext<FieldContextValue | null>(null);

export const FieldProvider = FieldContext.Provider;

export interface FieldBinding {
  /** A field is around: the control does not own its id or its description. */
  present: boolean;
  id: string;
  describedBy?: string;
  invalid: boolean;
  required: boolean;
}

export function useField(fallbackId: string): FieldBinding {
  const field = useContext(FieldContext);
  return {
    present: field !== null,
    id: field?.id ?? fallbackId,
    describedBy: field?.describedBy,
    invalid: field?.invalid ?? false,
    required: field?.required ?? false,
  };
}
