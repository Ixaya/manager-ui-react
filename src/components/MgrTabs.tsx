import { useRef, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../internal/cx';
import { useMgrId } from '../internal/ids';
import type { TabItem } from '../types';
import '../styles/parts.css';
import '../styles/MgrTabs.css';

export interface MgrTabsProps {
  tabs: TabItem[];
  /** The active tab id, `v-model` in Vue. */
  value: string;
  onChange?: (id: string) => void;
  /** Names the set of tabs: "Invoice sections", "Settings". */
  label?: string;
  className?: string;
  /** Vue's default slot, with `active` in `MgrTabs`'s own slot scope. */
  children?: ReactNode | ((active: string) => ReactNode);
}

/**
 * A tab list with automatic activation, as the ARIA practices recommend for
 * panels that are cheap to render.
 *
 * Arrow keys move between enabled tabs and wrap; Home and End jump to the ends;
 * only the active tab is in the tab order, so Tab leaves the widget instead of
 * walking through every label.
 */
export function MgrTabs({ tabs, value, onChange, label = '', className, children }: MgrTabsProps) {
  const generated = useMgrId();
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);

  const enabled = tabs.map((tab, index) => ({ tab, index })).filter((entry) => !entry.tab.disabled);

  function select(tab: TabItem, index: number, moveFocus = true): void {
    if (tab.disabled) return;
    onChange?.(tab.id);
    if (moveFocus) {
      // After the parent has re-rendered with the new value, the tab is the one
      // to focus; focusing synchronously is enough because the button exists.
      requestAnimationFrame(() => buttons.current[index]?.focus());
    }
  }

  function onKeydown(event: KeyboardEvent<HTMLDivElement>): void {
    if (enabled.length === 0) return;
    const position = Math.max(
      0,
      enabled.findIndex((entry) => entry.tab.id === value),
    );
    const moves: Record<string, number> = {
      ArrowRight: (position + 1) % enabled.length,
      ArrowLeft: (position - 1 + enabled.length) % enabled.length,
      Home: 0,
      End: enabled.length - 1,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const target = enabled[moves[event.key] ?? 0];
    if (target) select(target.tab, target.index);
  }

  const active = value;

  return (
    <div className={cx('mgr-tabs', className)}>
      <div className="mgr-tabs__list" role="tablist" aria-label={label || undefined} onKeyDown={onKeydown}>
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            ref={(element) => {
              buttons.current[index] = element;
            }}
            id={`${generated}-tab-${tab.id}`}
            className={cx('mgr-tabs__tab', tab.id === active && 'mgr-tabs__tab--current')}
            type="button"
            role="tab"
            aria-selected={tab.id === active}
            aria-controls={`${generated}-panel-${tab.id}`}
            tabIndex={tab.id === active ? 0 : -1}
            disabled={tab.disabled}
            onClick={() => select(tab, index, false)}
          >
            {tab.label}
            {tab.badge !== undefined && <span className="mgr-tabs__badge">{tab.badge}</span>}
          </button>
        ))}
      </div>

      <div
        id={`${generated}-panel-${active}`}
        className="mgr-tabs__panel"
        role="tabpanel"
        aria-labelledby={`${generated}-tab-${active}`}
        tabIndex={0}
      >
        {typeof children === 'function' ? children(active) : children}
      </div>
    </div>
  );
}
