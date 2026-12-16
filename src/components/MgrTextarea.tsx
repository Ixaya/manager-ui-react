import { forwardRef, useCallback, useLayoutEffect, useRef, type TextareaHTMLAttributes } from 'react';
import { cx } from '../internal/cx';
import { useField } from '../internal/field';
import { useControllableState, useControlId } from '../internal/state';

export interface MgrTextareaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'defaultValue' | 'onChange' | 'readOnly'> {
  readonly?: boolean;
  invalid?: boolean;
  /** Grow with the content instead of showing a scrollbar inside a form. */
  autoGrow?: boolean;
  /** Spelled as the source API spells it; React's attribute is `maxLength`. */
  maxlength?: number;
  value?: string | null;
  defaultValue?: string;
  onChange?: (value: string) => void;
}

export const MgrTextarea = forwardRef<HTMLTextAreaElement, MgrTextareaProps>(function MgrTextarea(
  {
    id,
    name,
    placeholder,
    rows = 4,
    maxlength,
    disabled = false,
    readonly = false,
    invalid = false,
    autoGrow = false,
    value: valueProp,
    defaultValue,
    onChange,
    className,
    ...rest
  },
  forwardedRef,
) {
  const generated = useControlId();
  const field = useField(`${generated}-textarea`);
  const [value, setValue] = useControllableState<string | null>(valueProp, defaultValue ?? '', onChange);
  const textareaId = id ?? field.id;
  const isInvalid = invalid || field.invalid;
  const length = (value ?? '').length;
  const inner = useRef<HTMLTextAreaElement | null>(null);

  const setRefs = useCallback(
    (element: HTMLTextAreaElement | null) => {
      inner.current = element;
      if (typeof forwardedRef === 'function') forwardedRef(element);
      else if (forwardedRef) forwardedRef.current = element;
    },
    [forwardedRef],
  );

  useLayoutEffect(() => {
    const element = inner.current;
    if (!element || !autoGrow) return;
    element.style.height = 'auto';
    element.style.height = `${element.scrollHeight}px`;
  }, [autoGrow, value]);

  return (
    <div className={cx('mgr-textarea', className)}>
      <textarea
        ref={setRefs}
        id={textareaId}
        value={value ?? ''}
        onChange={(event) => setValue(event.target.value)}
        className="mgr-control mgr-textarea__native"
        name={name}
        rows={rows}
        placeholder={placeholder}
        maxLength={maxlength}
        disabled={disabled}
        readOnly={readonly}
        aria-invalid={isInvalid || undefined}
        aria-describedby={field.describedBy}
        aria-required={field.required || undefined}
        {...rest}
      />
      {/* The counter is decoration: `maxlength` is what a screen reader announces,
          and a live region firing on every keystroke would talk over the person typing. */}
      {maxlength ? (
        <p className="mgr-textarea__counter" aria-hidden="true">
          {length} / {maxlength}
        </p>
      ) : null}
    </div>
  );
});
