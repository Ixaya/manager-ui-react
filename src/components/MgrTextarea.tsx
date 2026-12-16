import { useEffect, useRef, type TextareaHTMLAttributes } from 'react';
import { useField } from '../internal/field';
import { useMgrId } from '../internal/ids';
import '../styles/parts.css';
import '../styles/MgrTextarea.css';

export interface MgrTextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'onChange' | 'maxLength' | 'readOnly'> {
  /** The value, `v-model` in Vue. `onChange` receives the value, not the event. */
  value?: string | null;
  onChange?: (value: string) => void;
  /** Keeps Vue's spelling so the prop is the same word in both implementations. */
  maxlength?: number;
  /** Keeps Vue's spelling; forwarded to the DOM `readOnly`. */
  readonly?: boolean;
  invalid?: boolean;
  /** Grow with the content instead of showing a scrollbar inside a form. */
  autoGrow?: boolean;
}

/**
 * A multi-line field, with the counter drawn as decoration.
 *
 * `maxlength` is what a screen reader announces; the counter is `aria-hidden`
 * on purpose, because a live region firing on every keystroke talks over the
 * person typing.
 */
export function MgrTextarea({
  id,
  value,
  onChange,
  rows = 4,
  maxlength,
  readonly = false,
  invalid = false,
  autoGrow = false,
  className,
  ...rest
}: MgrTextareaProps) {
  const generated = useMgrId();
  const field = useField(`${generated}-textarea`);
  const textareaId = id ?? field.id;
  const isInvalid = invalid || field.invalid;
  const element = useRef<HTMLTextAreaElement>(null);
  const length = (value ?? '').length;

  useEffect(() => {
    const node = element.current;
    if (!node || !autoGrow) return;
    node.style.height = 'auto';
    node.style.height = `${node.scrollHeight}px`;
  }, [value, autoGrow]);

  return (
    <div className="mgr-textarea">
      <textarea
        {...rest}
        ref={element}
        id={textareaId}
        className={['mgr-control', 'mgr-textarea__native', className].filter(Boolean).join(' ')}
        rows={rows}
        maxLength={maxlength}
        readOnly={readonly}
        value={value ?? ''}
        onChange={(event) => onChange?.(event.target.value)}
        aria-invalid={isInvalid || undefined}
        aria-describedby={field.describedBy}
        aria-required={field.required || undefined}
      />
      {maxlength !== undefined && (
        <p className="mgr-textarea__counter" aria-hidden="true">
          {length} / {maxlength}
        </p>
      )}
    </div>
  );
}
