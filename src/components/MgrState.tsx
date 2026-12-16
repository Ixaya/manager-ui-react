import type { ReactNode } from 'react';
import { MgrSpinner } from './MgrSpinner';
import { MgrButton } from './MgrButton';
import type { RestError, StateVariant } from '../types';
import '../styles/parts.css';
import '../styles/MgrState.css';

export interface MgrStateProps {
  variant: StateVariant;
  /** Defaults are per variant; override when the screen knows more. */
  title?: string;
  description?: string;
  actionLabel?: string;
  /** The envelope from a failed request, when the screen has one. */
  error?: RestError | null;
  /** The permission the caller lacks, for `forbidden`. */
  permission?: string;
  /** Inside a table or a card: less air, no page-sized heading. */
  dense?: boolean;
  /** Turn the retry button off when the screen offers its own recovery. */
  showAction?: boolean;
  onAction?: () => void;
  className?: string;
  children?: ReactNode;
}

const COPY: Record<StateVariant, { title: string; description: string; action: string }> = {
  empty: {
    title: 'Nothing here yet',
    description: 'There is nothing to show. When there is, it will appear here.',
    action: '',
  },
  loading: {
    title: 'Loading',
    description: '',
    action: '',
  },
  error: {
    title: 'This did not load',
    description: 'The server did not answer as expected. You can try again.',
    action: 'Try again',
  },
  forbidden: {
    title: 'You do not have access',
    description: 'Ask an administrator for the permission this page needs.',
    action: '',
  },
};

/**
 * The four states of a Manager screen, in the component rather than in each page.
 *
 * `error` renders the framework's REST error contract: `message` is the specific
 * sentence, the diagnostics under `error` are shown once in small type for
 * whoever has to file the bug. Nothing here can print `[object Object]`, and a
 * suppressed 5xx — which arrives with no diagnostics at all — still reads as a
 * sentence instead of a blank panel.
 */
export function MgrState({
  variant,
  title = '',
  description = '',
  actionLabel = '',
  error = null,
  permission = '',
  dense = false,
  showAction = true,
  onAction,
  className,
  children,
}: MgrStateProps) {
  const copy = COPY[variant];
  const heading = title || (variant === 'error' && error?.message ? error.message : copy.title);
  const body = description || copy.description;
  const action = showAction ? actionLabel || copy.action : '';

  /** The categorical label plus the HTTP class — never the raw object. */
  const diagnostic = (() => {
    if (!error) return '';
    const parts: string[] = [];
    const detail = error.error;
    if (detail) {
      const categorical =
        detail.heading ?? detail.class ?? detail.severity ?? (detail.errno !== undefined ? `errno ${detail.errno}` : '');
      if (categorical) parts.push(String(categorical));
    }
    if (error.httpStatus) parts.push(`HTTP ${error.httpStatus}`);
    return parts.join(' · ');
  })();

  const role = variant === 'error' ? 'alert' : variant === 'loading' ? 'status' : undefined;
  const live = variant === 'loading' ? 'polite' : undefined;

  return (
    <div className={['mgr-state', dense ? 'mgr-state--dense' : '', className].filter(Boolean).join(' ')} role={role} aria-live={live}>
      {variant === 'loading' ? (
        <MgrSpinner size="md" label={heading} />
      ) : (
        <svg className="mgr-state__mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          {variant === 'empty' && (
            <>
              <rect x="3.5" y="5.5" width="17" height="13" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M3.5 10.5h17" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </>
          )}
          {variant === 'error' && (
            <>
              <path d="M12 4.5 21 19.5H3z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M12 10v4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="12" cy="17" r="0.9" fill="currentColor" />
            </>
          )}
          {variant === 'forbidden' && (
            <>
              <rect x="5" y="10.5" width="14" height="9.5" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </>
          )}
        </svg>
      )}

      <p className="mgr-state__title">{heading}</p>
      {body && <p className="mgr-state__description">{body}</p>}
      {permission && (
        <p className="mgr-state__meta">
          Required permission: <code>{permission}</code>
        </p>
      )}
      {diagnostic && <p className="mgr-state__meta mgr-state__meta--diagnostic">{diagnostic}</p>}
      {action && (
        <MgrButton variant="secondary" size="sm" onClick={onAction}>
          {action}
        </MgrButton>
      )}
      {children}
    </div>
  );
}
