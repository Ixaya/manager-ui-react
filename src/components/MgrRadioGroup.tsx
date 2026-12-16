import type { FieldsetHTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import { RadioGroupContext } from '../internal/radio-group';
import { useControllableState, useControlId } from '../internal/state';

export interface MgrRadioGroupProps extends Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, 'onChange' | 'name'> {
  /** The question the radios answer. A group without it is a list of options
      nobody can interpret. */
  legend: string;
  hint?: string;
  error?: string | null;
  name?: string;
  required?: boolean;
  value?: string | number | null;
  defaultValue?: string | number;
  onChange?: (value: string | number) => void;
}

export function MgrRadioGroup({
  legend,
  hint,
  error = null,
  name,
  disabled = false,
  required = false,
  value: valueProp,
  defaultValue,
  onChange,
  className,
  children,
  ...rest
}: MgrRadioGroupProps) {
  const generated = useControlId();
  const groupName = name ?? `${generated}-radio`;
  const hintId = hint ? `${generated}-hint` : undefined;
  const errorId = error ? `${generated}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;
  const [value, setValue] = useControllableState<string | number | null>(valueProp, defaultValue ?? null, onChange as (value: string | number | null) => void);

  return (
    <fieldset
      className={cx('mgr-radio-group', className)}
      disabled={disabled}
      aria-invalid={error ? 'true' : undefined}
      {...rest}
    >
      <legend className="mgr-radio-group__legend">
        {legend}
        {required ? (
          <span className="mgr-radio-group__required" aria-hidden="true">
            *
          </span>
        ) : null}
      </legend>
      <RadioGroupContext.Provider
        value={{
          name: groupName,
          value,
          invalid: Boolean(error),
          describedBy,
          select: (next: string | number) => {
            if (!disabled) setValue(next);
          },
        }}
      >
        <div className="mgr-radio-group__items">{children}</div>
      </RadioGroupContext.Provider>
      {hint ? (
        <p id={hintId} className="mgr-hint">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="mgr-error" role="alert">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
