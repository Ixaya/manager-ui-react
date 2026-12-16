import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../internal/cx';
import { useFocusTrap } from '../internal/useFocusTrap';
import { useEnterTransition } from '../internal/useEnterTransition';
import { useMgrId } from '../internal/ids';
import '../styles/parts.css';
import '../styles/MgrDrawer.css';

export interface MgrDrawerProps {
  title: string;
  description?: string;
  /** 'end' is the side that does not cover the reading edge in a left-to-right UI. */
  side?: 'start' | 'end';
  size?: 'sm' | 'md' | 'lg';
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

const WIDTH: Record<NonNullable<MgrDrawerProps['size']>, string> = {
  sm: 'var(--mgr-size-drawer-sm)',
  md: 'var(--mgr-size-drawer)',
  lg: 'var(--mgr-size-drawer-lg)',
};

/**
 * A panel that slides over the page: same focus contract as `MgrModal`, but the
 * page behind stays visible and the panel keeps its own scroll.
 */
export function MgrDrawer({
  title,
  description = '',
  side = 'end',
  size = 'md',
  dismissible = true,
  closeLabel = 'Close',
  open = false,
  onClose,
  children,
  footer,
  className,
}: MgrDrawerProps) {
  const generated = useMgrId();
  const panel = useRef<HTMLDivElement>(null);
  const enter = useEnterTransition(open, 'mgr-drawer');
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
    <div
      className={cx('mgr-drawer', `mgr-drawer--${side}`, enter, className)}
      onClick={(event) => event.target === event.currentTarget && close()}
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
            {description && (
              <p id={`${generated}-description`} className="mgr-drawer__description">
                {description}
              </p>
            )}
          </div>
          {dismissible && (
            <button className="mgr-drawer__close" type="button" aria-label={closeLabel} onClick={close}>
              <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          )}
        </header>

        <div className="mgr-drawer__body">{children}</div>

        {footer && <footer className="mgr-drawer__footer">{footer}</footer>}
      </div>
    </div>,
    document.body,
  );
}
