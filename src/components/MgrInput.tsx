import type { CSSProperties, InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '../internal/cx';
import { useField } from '../internal/field';
import { useMgrId } from '../internal/ids';
import type { ControlSize } from '../types';
import '../styles/parts.css';
import '../styles/MgrInput.css';

type InputType = 'text' | 'email' | 'password' | 'search' | 'tel' | 'url' | 'number' | 'date' | 'time';

export interface MgrInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange' | 'size' | 'prefix' | 'autoComplete' | 'readOnly'> {
  type?: InputType;
  size?: ControlSize;
  /** The value, `v-model` in Vue. `onChange` receives the value, not the event. */
  value?: string | number | null;
  onChange?: (value: string) => void;
  /** Keeps Vue's spelling so the prop is the same word in both implementations. */
  autocomplete?: string;
  /** Keeps Vue's spelling; forwarded to the DOM `readOnly`. */
  readonly?: boolean;
  /** Right-aligned tabular digits: prices, counts, quantities. */
  numeric?: boolean;
  /** Short text or markup inside the box, before the value — Vue's `#prefix` slot. */
  prefix?: ReactNode;
  suffix?: ReactNode;
  invalid?: boolean;
  /** `class` describes the box, as in Vue; everything else goes to the input. */
  className?: string;
  style?: CSSProperties;
}

/**
 * A text box with an optional affix.
 *
 * The focus ring is drawn on the box, not on the inner input, so a prefix or a
 * suffix sits inside the affordance the keyboard user is following. The value is
 * controlled by the parent; without an `onChange` it behaves like a Vue `v-model`
 * with no listener — it shows what it was given and does not invent a value.
 */
export function MgrInput({
  type = 'text',
  size = 'md',
  id,
  value,
  onChange,
  autocomplete,
  readonly = false,
  numeric = false,
  prefix,
  suffix,
  invalid = false,
  className,
  style,
  ...rest
}: MgrInputProps) {
  const generated = useMgrId();
  const field = useField(`${generated}-input`);
  const inputId = id ?? field.id;
  const isInvalid = invalid || field.invalid;

  return (
    <div
      className={cx(
        'mgr-input',
        `mgr-input--${size}`,
        isInvalid && 'mgr-input--invalid',
        rest.disabled && 'mgr-input--disabled',
        numeric && 'mgr-input--numeric',
        className,
      )}
      style={style}
    >
      {prefix !== undefined && prefix !== null && (
        <span className="mgr-input__affix" aria-hidden="true">
          {prefix}
        </span>
      )}
      <input
        {...rest}
        id={inputId}
        className="mgr-input__native"
        type={type}
        value={value ?? ''}
        onChange={(event) => onChange?.(event.target.value)}
        autoComplete={autocomplete}
        readOnly={readonly}
        aria-invalid={isInvalid || undefined}
        aria-describedby={field.describedBy}
        aria-required={field.required || undefined}
      />
      {suffix !== undefined && suffix !== null && (
        <span className="mgr-input__affix" aria-hidden="true">
          {suffix}
        </span>
      )}
    </div>
  );
}
