import type { HTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import { FieldProvider } from '../internal/field';
import { useControlId } from '../internal/state';

export interface MgrFormFieldProps extends Omit<HTMLAttributes<HTMLDivElement>, 'id'> {
  label?: string;
  /** Shown under the control, always — a hint that disappears when the field is
      wrong is the moment the person needs it most. */
  hint?: string;
  /** The message to show when the value is not acceptable. Presence = invalid. */
  error?: string | null;
  required?: boolean;
  /** Point at a control that lives outside this component. */
  id?: string;
}

export function MgrFormField({
  label,
  hint,
  error = null,
  required = false,
  id,
  className,
  children,
  ...rest
}: MgrFormFieldProps) {
  const generated = useControlId();
  const controlId = id ?? `${generated}-control`;
  const hintId = hint ? `${generated}-hint` : undefined;
  const errorId = error ? `${generated}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cx('mgr-field', className)} {...rest}>
      {label ? (
        <label className="mgr-label" htmlFor={controlId}>
          {label}
          {required ? (
            <span className="mgr-label__required" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
      ) : null}
      <FieldProvider
        value={{ id: controlId, describedBy, invalid: Boolean(error), required }}
      >
        {children}
      </FieldProvider>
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
    </div>
  );
}
