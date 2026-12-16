import { createContext, useContext } from 'react';

export interface FieldContextValue {
  /** Id of the control the label points at. */
  id: string;
  /** Space-separated ids of hint and error text, or undefined. */
  describedBy?: string;
  invalid: boolean;
  required: boolean;
}

export const FieldContext = createContext<FieldContextValue | null>(null);

export interface FieldBindings {
  /** True when the control sits inside an MgrFormField. */
  present: boolean;
  id: string;
  describedBy?: string;
  invalid: boolean;
  required: boolean;
}

/**
 * A control reads the field around it instead of repeating four props.
 * That is what makes validation part of the system: `MgrFormField` owns the
 * label, the hint, the error and the ids that tie them together, so no screen
 * can forget `aria-describedby` — the wiring is not the screen's job.
 */
export function useField(fallbackId: string): FieldBindings {
  const field = useContext(FieldContext);
  return {
    present: field !== null,
    id: field?.id ?? fallbackId,
    describedBy: field?.describedBy,
    invalid: field?.invalid ?? false,
    required: field?.required ?? false,
  };
}
