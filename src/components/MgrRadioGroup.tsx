import { useMemo, type ReactNode } from 'react';
import { useMgrId } from '../internal/ids';
import { RadioGroupContext, type RadioGroupContextValue } from '../internal/radioGroup';
import '../styles/parts.css';
import '../styles/MgrRadioGroup.css';

export interface MgrRadioGroupProps {
  /** The question the radios answer. A group without it is a list of options
      nobody can interpret. */
  legend: string;
  hint?: string;
  error?: string | null;
  name?: string;
  /** `v-model` in Vue: `value` + `onChange`. */
  value?: string | number | null;
  onChange?: (value: string | number) => void;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  children?: ReactNode;
}

/**
 * A `fieldset` with a legend: the question, the options, the hint and the error.
 *
 * Validity and the described-by wiring live here and reach every radio through
 * the group context, so an error is announced once, on the group, instead of on
 * every option.
 */
export function MgrRadioGroup({
  legend,
  hint,
  error = null,
  name,
  value,
  onChange,
  disabled = false,
  required = false,
  className,
  children,
}: MgrRadioGroupProps) {
  const generated = useMgrId();
  const groupName = name ?? `${generated}-radio`;
  const hintId = hint ? `${generated}-hint` : undefined;
  const errorId = error ? `${generated}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  const context = useMemo<RadioGroupContextValue>(
    () => ({
      name: groupName,
      value,
      invalid: Boolean(error),
      describedBy,
      disabled,
      select: (next: string | number) => {
        if (!disabled) onChange?.(next);
      },
    }),
    [groupName, value, error, describedBy, disabled, onChange],
  );

  return (
    <fieldset
      className={['mgr-radio-group', className].filter(Boolean).join(' ')}
      disabled={disabled}
      aria-invalid={error ? 'true' : undefined}
    >
      <legend className="mgr-radio-group__legend">
        {legend}
        {required && (
          <span className="mgr-radio-group__required" aria-hidden="true">
            *
          </span>
        )}
      </legend>
      <RadioGroupContext.Provider value={context}>
        <div className="mgr-radio-group__items">{children}</div>
      </RadioGroupContext.Provider>
      {hint && (
        <p id={hintId} className="mgr-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mgr-error" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}
