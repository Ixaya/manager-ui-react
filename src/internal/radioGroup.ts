import { createContext, useContext } from 'react';

export interface RadioGroupContextValue {
  name: string;
  value: string | number | null | undefined;
  invalid: boolean;
  describedBy?: string;
  disabled: boolean;
  select: (value: string | number) => void;
}

export const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

/** A radio reads the group it belongs to: name, value, validity and the setter. */
export function useRadioGroupContext(): RadioGroupContextValue | null {
  return useContext(RadioGroupContext);
}
