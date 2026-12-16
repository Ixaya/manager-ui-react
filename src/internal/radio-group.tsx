import { createContext, useContext } from 'react';

/**
 * What `MgrRadio` reads from the `MgrRadioGroup` around it: the group owns the
 * name, the value, the invalid state and the description ids, so a radio inside
 * one cannot forget them.
 */
export interface RadioGroupContextValue {
  name: string;
  value: string | number | null | undefined;
  invalid: boolean;
  describedBy?: string;
  select: (value: string | number) => void;
}

export const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export function useRadioGroup(): RadioGroupContextValue | null {
  return useContext(RadioGroupContext);
}
