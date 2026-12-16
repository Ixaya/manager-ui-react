import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../internal/cx';
import { useFocusTrap } from '../internal/useFocusTrap';
import { useEnterTransition } from '../internal/useEnterTransition';
import { useMgrId } from '../internal/ids';
import '../styles/parts.css';
import '../styles/MgrModal.css';

export interface MgrModalProps {
  title: string;
  description?: string;
  size?: 'sm' | 'md' | 'lg';
  /** A modal that cannot be dismissed is a modal that traps people. Keep it true. */
  dismissible?: boolean;
  closeLabel?: string;
  /** `v-model` in Vue: `open` + `onClose`. */
  open?: boolean;
  onClose?: () => void;
  /** Vue's default slot. */
  children?: ReactNode;
  /** Vue's `#footer` slot. */
  footer?: ReactNode;
  className?: string;
}

const WIDTH: Record<NonNullable<MgrModalProps['size']>, string> = {
  sm: 'var(--mgr-size-modal-sm)',
  md: 'var(--mgr-size-modal-md)',
  lg: 'var(--mgr-size-modal-lg)',
};

/**
 * A dialog that behaves: focus enters the panel (not the close button), Tab
 * cannot leave, Escape closes it, focus returns to whatever opened it, and the
 * page behind stops scrolling.
 *
 * `dismissible={false}` removes the close button and the Escape and backdrop
 * exits at once — a dialog that can be dismissed in one path and not another is
 * the worst of both.
 */
export function MgrModal({
  title,
  description = '',
  size = 'md',
  dismissible = true,
  closeLabel = 'Close',
  open = false,
  onClose,
  children,
  footer,
  className,
}: MgrModalProps) {
  const generated = useMgrId();
  const panel = useRef<HTMLDivElement>(null);
  const enter = useEnterTransition(open, 'mgr-fade');
  useFocusTrap(panel, open);

  function close(): void {
    if (!dismissible) return;
    onClose?.();
  }

  useEffect(() => {
    if (!open || typeof document === 'undefined') return;
    function onKeydown(event: KeyboardEvent): void {
      if (event.key !== 'Escape') return;
      if (!dismissible) return;
      onClose?.();
    }
    document.addEventListener('keydown', onKeydown);
    return () => document.removeEventListener('keydown', onKeydown);
  }, [open, dismissible, onClose]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div className={cx('mgr-modal', enter, className)} onClick={(event) => event.target === event.currentTarget && close()}>
      <div
        ref={panel}
        className="mgr-modal__panel"
        style={{ maxWidth: WIDTH[size] }}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${generated}-title`}
        aria-describedby={description ? `${generated}-description` : undefined}
        tabIndex={-1}
      >
        <header className="mgr-modal__header">
          <div className="mgr-modal__heading">
            <h2 id={`${generated}-title`} className="mgr-modal__title">
              {title}
            </h2>
            {description && (
              <p id={`${generated}-description`} className="mgr-modal__description">
                {description}
              </p>
            )}
          </div>
          {dismissible && (
            <button className="mgr-modal__close" type="button" aria-label={closeLabel} onClick={close}>
              <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          )}
        </header>

        <div className="mgr-modal__body">{children}</div>

        {footer && <footer className="mgr-modal__footer">{footer}</footer>}
      </div>
    </div>,
    document.body,
  );
}
