import { useEffect, useRef, type ReactNode } from 'react';
import { cx } from '../internal/cx';
import { useField } from '../internal/field';
import { useMgrId } from '../internal/ids';
import '../styles/parts.css';
import '../styles/MgrCheckbox.css';

export interface MgrCheckboxProps {
  id?: string;
  name?: string;
  value?: string;
  /** `v-model` in Vue: `checked` + `onChange(next)`. */
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  invalid?: boolean;
  /** Neither checked nor unchecked: a parent whose children disagree. */
  indeterminate?: boolean;
  className?: string;
  children?: ReactNode;
}

/**
 * A checkbox whose painting is ours and whose behaviour is the browser's.
 *
 * The native input stays in the accessibility tree with its real keyboard
 * behaviour; only the box, the tick and the dash are drawn. The browser has no
 * `indeterminate` attribute, so it is set on the element the same way Vue does.
 */
export function MgrCheckbox({
  id,
  name,
  value,
  checked = false,
  onChange,
  disabled = false,
  invalid = false,
  indeterminate = false,
  className,
  children,
}: MgrCheckboxProps) {
  const generated = useMgrId();
  const field = useField(`${generated}-checkbox`);
  const inputId = id ?? field.id;
  const isInvalid = invalid || field.invalid;
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (input.current) input.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label className={cx('mgr-checkbox', disabled && 'mgr-checkbox--disabled', className)}>
      <input
        ref={input}
        id={inputId}
        className="mgr-checkbox__input"
        type="checkbox"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        aria-invalid={isInvalid || undefined}
        aria-describedby={field.describedBy}
        onChange={(event) => onChange?.(event.target.checked)}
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
}
