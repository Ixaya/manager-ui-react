import type { InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '../internal/cx';
import { useRadioGroup } from '../internal/radio-group';
import { useControlId } from '../internal/state';

export interface MgrRadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'checked' | 'onChange'> {
  /** The value this radio puts into the group when chosen. */
  value: string | number;
  disabled?: boolean;
  id?: string;
  children?: ReactNode;
}

export function MgrRadio({ value, disabled = false, id, className, children, ...rest }: MgrRadioProps) {
  const group = useRadioGroup();
  const generated = useControlId();
  const inputId = id ?? `${generated}-radio`;
  const checked = group !== null && group.value === value;

  return (
    <label className={cx('mgr-radio', (disabled || group === null) && 'mgr-radio--disabled', className)}>
      <input
        id={inputId}
        className="mgr-radio__input"
        type="radio"
        name={group?.name}
        value={value}
        checked={checked}
        disabled={disabled || group === null}
        aria-invalid={group?.invalid || undefined}
        aria-describedby={group?.describedBy}
        onChange={() => group?.select(value)}
        {...rest}
      />
      <span className="mgr-radio__dot" aria-hidden="true" />
      <span className="mgr-radio__label">{children}</span>
    </label>
  );
}
