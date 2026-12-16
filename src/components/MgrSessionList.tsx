import { MgrBadge } from './MgrBadge';
import { MgrButton } from './MgrButton';
import { MgrState } from './MgrState';
import type { ManagerSession, RestError } from '../types';
import '../styles/parts.css';
import '../styles/MgrSessionList.css';

export interface MgrSessionListProps {
  sessions: ManagerSession[];
  /** Id of the session whose revocation is in flight. */
  revoking?: string | null;
  canRevoke?: boolean;
  state?: 'ready' | 'loading' | 'error' | 'forbidden' | 'empty';
  error?: RestError | null;
  /** Locale for the dates; defaults to the environment's. */
  locale?: string;
  onRevoke?: (id: string) => void;
  onStateAction?: () => void;
  className?: string;
}

/**
 * The sessions the account has open, one row per device.
 *
 * Two rules come from the security side, not from the design side: the session
 * this browser is holding is never revocable from here (revoking it would log the
 * person out mid-action, and the honest way to do that is «Sign out»), and every
 * revocation says which device it is about before it is pressed.
 */
export function MgrSessionList({
  sessions,
  revoking = null,
  canRevoke = true,
  state = 'ready',
  error = null,
  locale,
  onRevoke,
  onStateAction,
  className,
}: MgrSessionListProps) {
  const visibleState = state === 'ready' && sessions.length === 0 ? 'empty' : state;

  const formatter = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' });

  function seen(value: string): string {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : formatter.format(date);
  }

  return (
    <div className={['mgr-sessions', className].filter(Boolean).join(' ')}>
      {visibleState !== 'ready' ? (
        <MgrState variant={visibleState} error={error} dense onAction={onStateAction} />
      ) : (
        <ul className="mgr-sessions__list">
          {sessions.map((session) => (
            <li key={session.id} className="mgr-sessions__row">
              <div className="mgr-sessions__where">
                <p className="mgr-sessions__device">
                  {session.device}
                  {session.current && (
                    <MgrBadge tone="info">This device</MgrBadge>
                  )}
                </p>
                <p className="mgr-sessions__detail">
                  {session.browser && <span>{session.browser}</span>}
                  {session.os && (
                    <>
                      <span className="mgr-sessions__sep" aria-hidden="true">
                        ·
                      </span>
                      <span>{session.os}</span>
                    </>
                  )}
                  {session.ip && (
                    <>
                      <span className="mgr-sessions__sep" aria-hidden="true">
                        ·
                      </span>
                      <span className="mgr-sessions__mono">{session.ip}</span>
                    </>
                  )}
                  {session.location && (
                    <>
                      <span className="mgr-sessions__sep" aria-hidden="true">
                        ·
                      </span>
                      <span>{session.location}</span>
                    </>
                  )}
                </p>
              </div>

              <p className="mgr-sessions__seen">
                <time dateTime={session.lastSeen}>Last active {seen(session.lastSeen)}</time>
              </p>

              <div className="mgr-sessions__action">
                {canRevoke && !session.current ? (
                  <MgrButton
                    variant="secondary"
                    size="sm"
                    loading={revoking === session.id}
                    aria-label={`Revoke the session on ${session.device}`}
                    onClick={() => onRevoke?.(session.id)}
                  >
                    Revoke
                  </MgrButton>
                ) : session.current ? (
                  <span className="mgr-sessions__hint">Sign out to end this one</span>
                ) : (
                  <span className="mgr-sessions__hint">Read only</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
