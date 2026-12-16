import { useCallback, useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { ControlSize } from '../types';
import { useFocusTrap } from '../internal/useFocusTrap';
import { useControlId } from '../internal/state';

export interface MgrModalProps {
  title: string;
  description?: string;
  size?: ControlSize;
  /** A modal that cannot be dismissed is a modal that traps people. Keep it true. */
  dismissible?: boolean;
  closeLabel?: string;
  /** Replaces `v-model`: the host owns whether the dialog is up. */
  open?: boolean;
  onClose?: () => void;
  footer?: ReactNode;
  children?: ReactNode;
}

const WIDTH: Record<ControlSize, string> = {
  sm: 'var(--mgr-size-modal-sm)',
  md: 'var(--mgr-size-modal-md)',
  lg: 'var(--mgr-size-modal-lg)',
};

export function MgrModal({
  title,
  description = '',
  size = 'md',
  dismissible = true,
  closeLabel = 'Close',
  open = false,
  onClose,
  footer,
  children,
}: MgrModalProps) {
  const generated = useControlId();
  const panel = useRef<HTMLDivElement | null>(null);
  useFocusTrap(panel, open);

  const close = useCallback(() => {
    if (!dismissible) return;
    onClose?.();
  }, [dismissible, onClose]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeydown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKeydown);
    return () => document.removeEventListener('keydown', onKeydown);
  }, [open, close]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div className="mgr-modal" onClick={(event) => (event.target === event.currentTarget ? close() : undefined)}>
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
            {description ? (
              <p id={`${generated}-description`} className="mgr-modal__description">
                {description}
              </p>
            ) : null}
          </div>
          {dismissible ? (
            <button className="mgr-modal__close" type="button" aria-label={closeLabel} onClick={close}>
              <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          ) : null}
        </header>

        <div className="mgr-modal__body">{children}</div>

        {footer ? <footer className="mgr-modal__footer">{footer}</footer> : null}
      </div>
    </div>,
    document.body,
  );
}
