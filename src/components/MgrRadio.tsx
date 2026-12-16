import type { ReactNode } from 'react';
import { cx } from '../internal/cx';
import { useMgrId } from '../internal/ids';
import { useRadioGroupContext } from '../internal/radioGroup';
import '../styles/parts.css';
import '../styles/MgrRadio.css';

export interface MgrRadioProps {
  /** The value this radio puts into the group when chosen. */
  value: string | number;
  disabled?: boolean;
  id?: string;
  className?: string;
  children?: ReactNode;
}

/**
 * One option of an `MgrRadioGroup`. It reads the group instead of carryings its
 * own name, value and validity — a radio outside a group is disabled, because a
 * choice nobody can act on is not an offer.
 */
export function MgrRadio({ value, disabled = false, id, className, children }: MgrRadioProps) {
  const group = useRadioGroupContext();
  const generated = useMgrId();
  const inputId = id ?? `${generated}-radio`;
  const checked = group?.value === value;
  const isDisabled = disabled || !group;

  return (
    <label className={cx('mgr-radio', isDisabled && 'mgr-radio--disabled', className)}>
      <input
        id={inputId}
        className="mgr-radio__input"
        type="radio"
        name={group?.name}
        value={value}
        checked={checked}
        disabled={isDisabled}
        aria-invalid={group?.invalid || undefined}
        aria-describedby={group?.describedBy}
        onChange={() => group?.select(value)}
      />
      <span className="mgr-radio__dot" aria-hidden="true" />
      <span className="mgr-radio__label">{children}</span>
    </label>
  );
}
