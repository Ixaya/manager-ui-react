import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import type { ControlSize } from '../types';
import { cx } from '../internal/cx';
import { useField } from '../internal/field';
import { useControllableState, useControlId } from '../internal/state';

export interface MgrInputProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'size' | 'type' | 'prefix' | 'value' | 'defaultValue' | 'onChange' | 'readOnly'
  > {
  type?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'url' | 'number' | 'date' | 'time';
  size?: ControlSize;
  /** Spelled as the source API spells it; React's attribute is `autoComplete`. */
  autocomplete?: string;
  readonly?: boolean;
  invalid?: boolean;
  /** Right-aligned tabular digits: prices, counts, quantities. */
  numeric?: boolean;
  /** Short text inside the box, before the value (a currency sign, an `@…`). */
  prefix?: string;
  suffix?: string;
  value?: string | number | null;
  defaultValue?: string | number;
  onChange?: (value: string) => void;
  /** Replaces the prefix/suffix text when a glyph is needed. */
  prefixNode?: ReactNode;
  suffixNode?: ReactNode;
}

export const MgrInput = forwardRef<HTMLInputElement, MgrInputProps>(function MgrInput(
  {
    type = 'text',
    size = 'md',
    id,
    name,
    placeholder,
    autocomplete,
    disabled = false,
    readonly = false,
    invalid = false,
    numeric = false,
    prefix,
    suffix,
    prefixNode,
    suffixNode,
    value: valueProp,
    defaultValue,
    onChange,
    className,
    style,
    ...rest
  },
  ref,
) {
  const generated = useControlId();
  const field = useField(`${generated}-input`);
  const [value, setValue] = useControllableState<string | number | null>(valueProp, defaultValue ?? '', onChange);
  const inputId = id ?? field.id;
  const isInvalid = invalid || field.invalid;
  const hasPrefix = prefix !== undefined || prefixNode !== undefined;
  const hasSuffix = suffix !== undefined || suffixNode !== undefined;

  return (
    <div
      className={cx(
        'mgr-input',
        `mgr-input--${size}`,
        isInvalid && 'mgr-input--invalid',
        disabled && 'mgr-input--disabled',
        numeric && 'mgr-input--numeric',
        className,
      )}
      style={style}
    >
      {hasPrefix ? (
        <span className="mgr-input__affix" aria-hidden="true">
          {prefixNode ?? prefix}
        </span>
      ) : null}
      <input
        ref={ref}
        id={inputId}
        value={value ?? ''}
        onChange={(event) => setValue(event.target.value)}
        className="mgr-input__native"
        type={type}
        name={name}
        placeholder={placeholder}
        autoComplete={autocomplete}
        disabled={disabled}
        readOnly={readonly}
        aria-invalid={isInvalid || undefined}
        aria-describedby={field.describedBy}
        aria-required={field.required || undefined}
        {...rest}
      />
      {hasSuffix ? (
        <span className="mgr-input__affix" aria-hidden="true">
          {suffixNode ?? suffix}
        </span>
      ) : null}
    </div>
  );
});
