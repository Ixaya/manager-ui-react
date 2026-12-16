import { Fragment, type HTMLAttributes } from 'react';
import type { BadgeTone, ModuleManifest } from '../types';
import { cx } from '../internal/cx';
import { MgrBadge } from './MgrBadge';
import { MgrButton } from './MgrButton';

export interface MgrModuleCardProps extends Omit<HTMLAttributes<HTMLElement>, 'onToggle'> {
  module: ModuleManifest;
  /** Whether this person may change the module state. */
  canManage?: boolean;
  /** Shown while the toggle is in flight. */
  busy?: boolean;
  onToggle?: (name: string, next: boolean) => void;
  onOpen?: (name: string) => void;
}

const TONES: Record<string, BadgeTone> = {
  enabled: 'success',
  disabled: 'neutral',
  invalid: 'danger',
  unchecked: 'warning',
};

/**
 * The card for one module in the admin's module list.
 *
 * It shows what the registry says, not what the manifest claims: `state` comes
 * from the registry (`enabled`, `disabled`, `invalid`, `unchecked`), and an
 * `invalid` module says why in `stateDetail`. A first-party module declares no
 * version — it inherits the framework's — so the card omits the field instead of
 * printing an empty line.
 */
export function MgrModuleCard({
  module,
  canManage = false,
  busy = false,
  onToggle,
  onOpen,
  className,
  ...rest
}: MgrModuleCardProps) {
  const tone = TONES[module.state] ?? 'neutral';
  const ports = Object.entries(module.provides ?? {});
  const isOn = module.state === 'enabled';

  return (
    <article className={cx('mgr-module', `mgr-module--${module.state}`, className)} {...rest}>
      <header className="mgr-module__head">
        <div className="mgr-module__id">
          <h3 className="mgr-module__title">{module.title}</h3>
          <p className="mgr-module__key">
            <code>{module.name}</code>
            <span className="mgr-module__sep" aria-hidden="true">
              ·
            </span>
            <span>contract {module.contract}</span>
            {module.version ? (
              <>
                <span className="mgr-module__sep" aria-hidden="true">
                  ·
                </span>
                <span>{module.version}</span>
              </>
            ) : null}
            <span className="mgr-module__sep" aria-hidden="true">
              ·
            </span>
            <span>{module.license}</span>
          </p>
        </div>
        <MgrBadge tone={tone} dot>
          {module.state}
        </MgrBadge>
      </header>

      <p className="mgr-module__description">{module.description}</p>

      {module.state === 'invalid' && module.stateDetail ? (
        <p className="mgr-module__problem">{module.stateDetail}</p>
      ) : null}

      {ports.length > 0 ? (
        <dl className="mgr-module__ports">
          {ports.map(([port, connections]) => (
            <Fragment key={port}>
              <dt className="mgr-module__port">{port}</dt>
              <dd className="mgr-module__connections">{connections.join(', ')}</dd>
            </Fragment>
          ))}
        </dl>
      ) : null}

      <footer className="mgr-module__foot">
        {module.permission ? (
          <p className="mgr-module__permission">
            Needs <code>{module.permission}</code>
          </p>
        ) : (
          <p className="mgr-module__permission">No extra permission</p>
        )}

        <div className="mgr-module__actions">
          <MgrButton
            variant="ghost"
            size="sm"
            disabled={module.state === 'invalid'}
            onClick={() => onOpen?.(module.name)}
          >
            Open
          </MgrButton>
          {canManage ? (
            <MgrButton
              variant={isOn ? 'secondary' : 'primary'}
              size="sm"
              loading={busy}
              onClick={() => onToggle?.(module.name, !isOn)}
            >
              {isOn ? 'Disable' : 'Enable'}
            </MgrButton>
          ) : (
            <p className="mgr-module__readonly">Read only: you cannot change module state.</p>
          )}
        </div>
      </footer>
    </article>
  );
}
