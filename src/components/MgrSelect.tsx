import { forwardRef, type SelectHTMLAttributes } from 'react';
import type { ControlSize } from '../types';
import { cx } from '../internal/cx';
import { useField } from '../internal/field';
import { useControllableState, useControlId } from '../internal/state';

export interface MgrSelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size' | 'value' | 'defaultValue' | 'onChange'> {
  size?: ControlSize;
  /** Shown as a disabled first option while no value is chosen. */
  placeholder?: string;
  invalid?: boolean;
  value?: string | number | null;
  defaultValue?: string | number;
  onChange?: (value: string) => void;
}

/**
 * A native `<select>`, styled — not a hand-built listbox. The browser gives us
 * keyboard support, type-ahead, the platform picker on a phone and screen-reader
 * behaviour no custom widget matches, for free. A custom select would be a
 * combobox, and `MgrCombobox` is that, for when the list has to be filtered or
 * drawn with more than one line per option.
 */
export const MgrSelect = forwardRef<HTMLSelectElement, MgrSelectProps>(function MgrSelect(
  {
    id,
    name,
    size = 'md',
    placeholder,
    disabled = false,
    invalid = false,
    required = false,
    value: valueProp,
    defaultValue,
    onChange,
    className,
    children,
    ...rest
  },
  ref,
) {
  const generated = useControlId();
  const field = useField(`${generated}-select`);
  const [value, setValue] = useControllableState<string | number | null>(valueProp, defaultValue ?? '', onChange);
  const selectId = id ?? field.id;
  const isInvalid = invalid || field.invalid;
  const isRequired = required || field.required;

  return (
    <div className={cx('mgr-select', `mgr-select--${size}`, disabled && 'mgr-select--disabled', className)}>
      <select
        ref={ref}
        id={selectId}
        value={value ?? ''}
        onChange={(event) => setValue(event.target.value)}
        className="mgr-select__native"
        name={name}
        disabled={disabled}
        aria-invalid={isInvalid || undefined}
        aria-describedby={field.describedBy}
        aria-required={isRequired || undefined}
        {...rest}
      >
        {placeholder ? (
          <option value="" disabled>
            {placeholder}
          </option>
        ) : null}
        {children}
      </select>
      <svg className="mgr-select__chevron" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path d="M4 6.5 8 10.5 12 6.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
  );
});
