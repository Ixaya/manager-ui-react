import { useMemo, type ReactNode } from 'react';
import { FieldContext } from '../internal/field';
import { useMgrId } from '../internal/ids';
import '../styles/parts.css';
import '../styles/MgrFormField.css';

export interface MgrFormFieldProps {
  label?: string;
  /** Shown under the control, always — a hint that disappears when the field is
      wrong is the moment the person needs it most. */
  hint?: string;
  /** The message to show when the value is not acceptable. Presence = invalid. */
  error?: string | null;
  required?: boolean;
  /** Point at a control that lives outside this component. */
  id?: string;
  children?: ReactNode;
}

/**
 * The field, not just its decoration: the label, the hint, the error and the ids
 * that tie them to the control.
 *
 * A control inside reads this through `useField()` and inherits `id`,
 * `aria-describedby`, `aria-invalid` and `aria-required`. That is why no screen
 * can forget the wiring — here it is not the screen's job.
 */
export function MgrFormField({ label, hint, error = null, required = false, id, children }: MgrFormFieldProps) {
  const generated = useMgrId();
  const controlId = id ?? `${generated}-control`;
  const hintId = hint ? `${generated}-hint` : undefined;
  const errorId = error ? `${generated}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  const value = useMemo(
    () => ({ id: controlId, describedBy, invalid: Boolean(error), required }),
    [controlId, describedBy, error, required],
  );

  return (
    <div className="mgr-field">
      <FieldContext.Provider value={value}>
        {label && (
          <label className="mgr-label" htmlFor={controlId}>
            {label}
            {required && (
              <span className="mgr-label__required" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}
        {children}
      </FieldContext.Provider>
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
    </div>
  );
}
