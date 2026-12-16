import { forwardRef, useCallback, useEffect, useRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../internal/cx';
import { useField } from '../internal/field';
import { useControllableState, useControlId } from '../internal/state';

export interface MgrCheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'checked' | 'defaultChecked' | 'onChange'> {
  /** Neither checked nor unchecked: a parent whose children disagree. */
  indeterminate?: boolean;
  invalid?: boolean;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  children?: ReactNode;
}

export const MgrCheckbox = forwardRef<HTMLInputElement, MgrCheckboxProps>(function MgrCheckbox(
  {
    id,
    name,
    value,
    disabled = false,
    invalid = false,
    indeterminate = false,
    checked: checkedProp,
    defaultChecked = false,
    onChange,
    className,
    children,
    ...rest
  },
  forwardedRef,
) {
  const generated = useControlId();
  const field = useField(`${generated}-checkbox`);
  const [checked, setChecked] = useControllableState<boolean>(checkedProp, defaultChecked, onChange);
  const inputId = id ?? field.id;
  const isInvalid = invalid || field.invalid;
  const inner = useRef<HTMLInputElement | null>(null);

  const setRefs = useCallback(
    (element: HTMLInputElement | null) => {
      inner.current = element;
      if (typeof forwardedRef === 'function') forwardedRef(element);
      else if (forwardedRef) forwardedRef.current = element;
    },
    [forwardedRef],
  );

  useEffect(() => {
    if (inner.current) inner.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label className={cx('mgr-checkbox', disabled && 'mgr-checkbox--disabled', className)}>
      <input
        ref={setRefs}
        id={inputId}
        type="checkbox"
        className="mgr-checkbox__input"
        name={name}
        value={value}
        checked={checked}
        onChange={(event) => setChecked(event.target.checked)}
        disabled={disabled}
        aria-invalid={isInvalid || undefined}
        aria-describedby={field.describedBy}
        {...rest}
      />
      <span className="mgr-checkbox__box" aria-hidden="true">
        <svg viewBox="0 0 12 12" className="mgr-checkbox__tick" focusable="false">
          <path d="M2.5 6.2 4.9 8.6 9.5 3.6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
        <span className="mgr-checkbox__dash" />
      </span>
      <span className="mgr-checkbox__label">{children}</span>
    </label>
  );
});
