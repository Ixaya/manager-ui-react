import type { ReactNode, SelectHTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import { useField } from '../internal/field';
import { useMgrId } from '../internal/ids';
import type { ControlSize } from '../types';
import '../styles/parts.css';
import '../styles/MgrSelect.css';

export interface MgrSelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'value' | 'onChange' | 'size'> {
  size?: ControlSize;
  /** The value, `v-model` in Vue. `onChange` receives the value, not the event. */
  value?: string | number | null;
  onChange?: (value: string) => void;
  /** Shown as a disabled first option while no value is chosen. */
  placeholder?: string;
  invalid?: boolean;
  /** The `<option>` elements, exactly as in Vue. */
  children?: ReactNode;
}

/**
 * A native `<select>`, styled — not a hand-built listbox.
 *
 * Why: the browser gives us keyboard support, type-ahead, the platform picker on
 * a phone and screen-reader behaviour that no custom widget matches, for free.
 * A custom select would be a combobox, and we already ship one (`MgrCombobox`)
 * for when the list has to be filtered or drawn with more than one line per
 * option.
 */
export function MgrSelect({
  id,
  name,
  size = 'md',
  value,
  onChange,
  placeholder,
  disabled = false,
  invalid = false,
  required = false,
  className,
  children,
  ...rest
}: MgrSelectProps) {
  const generated = useMgrId();
  const field = useField(`${generated}-select`);
  const selectId = id ?? field.id;
  const isInvalid = invalid || field.invalid;
  const isRequired = required || field.required;

  return (
    <div className={cx('mgr-select', `mgr-select--${size}`, disabled && 'mgr-select--disabled', className)}>
      <select
        {...rest}
        id={selectId}
        name={name}
        className="mgr-select__native"
        value={value ?? ''}
        onChange={(event) => onChange?.(event.target.value)}
        disabled={disabled}
        aria-invalid={isInvalid || undefined}
        aria-describedby={field.describedBy}
        aria-required={isRequired || undefined}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {children}
      </select>
      <svg className="mgr-select__chevron" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path d="M4 6.5 8 10.5 12 6.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}
