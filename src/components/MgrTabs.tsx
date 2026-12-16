import { useRef, type KeyboardEvent, type ReactNode } from 'react';
import type { TabItem } from '../types';
import { cx } from '../internal/cx';
import { useControllableState, useControlId } from '../internal/state';

export interface MgrTabsProps {
  tabs: TabItem[];
  /** Names the set of tabs: "Invoice sections", "Settings". */
  label?: string;
  /** The current tab id. Omit to let the component keep it. */
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  /** The Vue `#default` slot with `:active`; pass a function to read the active id. */
  children?: ReactNode | ((active: string) => ReactNode);
  className?: string;
}

export function MgrTabs({ tabs, label = '', value: valueProp, defaultValue, onChange, children, className }: MgrTabsProps) {
  const generated = useControlId();
  const [value, setValue] = useControllableState<string>(valueProp, defaultValue ?? '', onChange);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);

  const select = (tab: TabItem, index: number, moveFocus = true): void => {
    if (tab.disabled) return;
    setValue(tab.id);
    if (moveFocus) buttons.current[index]?.focus();
  };

  /** Automatic activation, as the ARIA practices recommend for cheap panels. */
  const onKeydown = (event: KeyboardEvent<HTMLDivElement>): void => {
    const enabled = tabs.map((tab, index) => ({ tab, index })).filter((entry) => !entry.tab.disabled);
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
  };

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
            className={cx('mgr-tabs__tab', tab.id === value && 'mgr-tabs__tab--current')}
            type="button"
            role="tab"
            aria-selected={tab.id === value}
            aria-controls={`${generated}-panel-${tab.id}`}
            tabIndex={tab.id === value ? 0 : -1}
            disabled={tab.disabled}
            onClick={() => select(tab, index, false)}
          >
            {tab.label}
            {tab.badge !== undefined ? <span className="mgr-tabs__badge">{tab.badge}</span> : null}
          </button>
        ))}
      </div>

      <div
        id={`${generated}-panel-${value}`}
        className="mgr-tabs__panel"
        role="tabpanel"
        aria-labelledby={`${generated}-tab-${value}`}
        tabIndex={0}
      >
        {typeof children === 'function' ? children(value) : children}
      </div>
    </div>
  );
}
