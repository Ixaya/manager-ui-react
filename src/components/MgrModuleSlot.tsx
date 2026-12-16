import { createElement, type ReactNode } from 'react';
import type { ModuleRegistry, ModuleSlotEntry } from '../types';
import '../styles/parts.css';
import '../styles/MgrModuleSlot.css';

export interface MgrModuleSlotProps {
  slot: string;
  registry: ModuleRegistry;
  variant?: 'nav' | 'list' | 'inline';
  /** Names the navigation landmark. Give each slot on a page its own. */
  label?: string;
  /** What a host calls the slot in prose when it is empty. */
  emptyText?: string;
  onSelect?: (id: string) => void;
  className?: string;
}

/** An entry that declares no order lands after the ones that do, never on top. */
const DEFAULT_ORDER = 1000;

/**
 * Mounts what the modules registry declares for one slot of the template.
 *
 * The template names a slot (`admin.nav.secondary`, `admin.content.top`) and
 * gets back whatever the active modules put there — the template never knows
 * which module drew it. Entries are sorted by `order` and then by label, so two
 * modules that both say `order: 10` still land in a stable, predictable place.
 *
 * An empty `nav` renders nothing: an empty navigation box is a hole that reads
 * as a failure. An empty `list` says it is empty, because in a content slot the
 * absence is the information.
 */
export function MgrModuleSlot({
  slot,
  registry,
  variant = 'nav',
  label = '',
  emptyText = '',
  onSelect,
  className,
}: MgrModuleSlotProps) {
  const declared = registry?.slots?.[slot] ?? [];
  const entries: ModuleSlotEntry[] = [...declared].sort((left, right) => {
    const order = (left.order ?? DEFAULT_ORDER) - (right.order ?? DEFAULT_ORDER);
    return order !== 0 ? order : left.label.localeCompare(right.label);
  });

  const isNav = variant === 'nav';
  if (isNav && entries.length === 0) return null;

  const children: ReactNode = (
    <>
      <ul className="mgr-slot__list">
        {entries.map((entry) => (
          <li key={`${entry.module}:${entry.id}`} className="mgr-slot__item">
            {entry.href && !entry.disabled ? (
              <a className="mgr-slot__link" href={entry.href} onClick={() => onSelect?.(entry.id)}>
                {entry.label}
                {entry.badge !== undefined && <span className="mgr-slot__badge">{entry.badge}</span>}
              </a>
            ) : !entry.href ? (
              <button className="mgr-slot__link" type="button" disabled={entry.disabled} onClick={() => onSelect?.(entry.id)}>
                {entry.label}
                {entry.badge !== undefined && <span className="mgr-slot__badge">{entry.badge}</span>}
              </button>
            ) : (
              <span className="mgr-slot__link mgr-slot__link--disabled" aria-disabled="true">
                {entry.label}
              </span>
            )}
          </li>
        ))}
      </ul>
      {entries.length === 0 && emptyText && <p className="mgr-slot__empty">{emptyText}</p>}
    </>
  );

  return createElement(
    isNav ? 'nav' : 'div',
    {
      className: ['mgr-slot', `mgr-slot--${variant}`, className].filter(Boolean).join(' '),
      'aria-label': isNav ? label || slot : undefined,
    },
    children,
  );
}
