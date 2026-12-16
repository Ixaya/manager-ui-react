import { useCallback, useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { ControlSize } from '../types';
import { useFocusTrap } from '../internal/useFocusTrap';
import { useControlId } from '../internal/state';

export interface MgrDrawerProps {
  title: string;
  description?: string;
  /** 'end' is the side that does not cover the reading edge in a left-to-right UI. */
  side?: 'start' | 'end';
  size?: ControlSize;
  dismissible?: boolean;
  closeLabel?: string;
  open?: boolean;
  onClose?: () => void;
  footer?: ReactNode;
  children?: ReactNode;
}

const WIDTH: Record<ControlSize, string> = {
  sm: 'var(--mgr-size-drawer-sm)',
  md: 'var(--mgr-size-drawer)',
  lg: 'var(--mgr-size-drawer-lg)',
};

export function MgrDrawer({
  title,
  description = '',
  side = 'end',
  size = 'md',
  dismissible = true,
  closeLabel = 'Close',
  open = false,
  onClose,
  footer,
  children,
}: MgrDrawerProps) {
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
    <div
      className={`mgr-drawer mgr-drawer--${side}`}
      onClick={(event) => (event.target === event.currentTarget ? close() : undefined)}
    >
      <div
        ref={panel}
        className="mgr-drawer__panel"
        style={{ maxWidth: WIDTH[size] }}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${generated}-title`}
        aria-describedby={description ? `${generated}-description` : undefined}
        tabIndex={-1}
      >
        <header className="mgr-drawer__header">
          <div className="mgr-drawer__heading">
            <h2 id={`${generated}-title`} className="mgr-drawer__title">
              {title}
            </h2>
            {description ? (
              <p id={`${generated}-description`} className="mgr-drawer__description">
                {description}
              </p>
            ) : null}
          </div>
          {dismissible ? (
            <button className="mgr-drawer__close" type="button" aria-label={closeLabel} onClick={close}>
              <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          ) : null}
        </header>

        <div className="mgr-drawer__body">{children}</div>

        {footer ? <footer className="mgr-drawer__footer">{footer}</footer> : null}
      </div>
    </div>,
    document.body,
  );
}
