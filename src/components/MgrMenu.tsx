import { Fragment, useCallback, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import type { MenuItem } from '../types';
import { cx } from '../internal/cx';
import { useClickOutside } from '../internal/useClickOutside';

export interface MgrMenuProps {
  items: MenuItem[];
  /** Text of the trigger button. Use `trigger` for anything richer. */
  label?: string;
  align?: 'start' | 'end';
  /** Hides the chevron when the trigger is an icon. */
  hideChevron?: boolean;
  trigger?: ReactNode;
  onSelect?: (id: string) => void;
  className?: string;
}

export function MgrMenu({
  items,
  label = 'Actions',
  align = 'start',
  hideChevron = false,
  trigger,
  onSelect,
  className,
}: MgrMenuProps) {
  const root = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menu = useRef<HTMLUListElement | null>(null);
  const [open, setOpen] = useState(false);

  /** The menu items that can take focus, in the order they are drawn. */
  const buttons = (): HTMLButtonElement[] =>
    Array.from(menu.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not([disabled])') ?? []);

  const close = useCallback((returnFocus = true) => {
    setOpen(false);
    if (returnFocus) triggerRef.current?.focus();
  }, []);

  useClickOutside(root, open, () => close(false), triggerRef);

  const openMenu = (focusFirst: boolean): void => {
    setOpen(true);
    if (focusFirst) {
      // After the list is in the DOM: those buttons do not exist before this paint.
      window.setTimeout(() => buttons()[0]?.focus(), 0);
    }
  };

  const moveFocus = (index: number): void => {
    const list = buttons();
    if (list.length === 0) return;
    list[(index + list.length) % list.length]?.focus();
  };

  const onMenuKeydown = (event: KeyboardEvent<HTMLUListElement>): void => {
    const list = buttons();
    const current = list.indexOf(document.activeElement as HTMLButtonElement);
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        moveFocus(current + 1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        moveFocus(current - 1);
        break;
      case 'Home':
        event.preventDefault();
        moveFocus(0);
        break;
      case 'End':
        event.preventDefault();
        moveFocus(list.length - 1);
        break;
      case 'Escape':
        event.preventDefault();
        close();
        break;
      case 'Tab':
        close(false);
        break;
      default:
        break;
    }
  };

  const choose = (item: MenuItem): void => {
    if (item.disabled) return;
    onSelect?.(item.id);
    close();
  };

  const onTriggerKeydown = (event: KeyboardEvent<HTMLButtonElement>): void => {
    if ((event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') && !open) {
      event.preventDefault();
      openMenu(true);
    }
    if (event.key === 'ArrowUp' && !open) {
      event.preventDefault();
      openMenu(false);
      window.setTimeout(() => moveFocus(buttons().length - 1), 0);
    }
  };

  return (
    <div ref={root} className={cx('mgr-menu', className)}>
      <button
        ref={triggerRef}
        className="mgr-menu__trigger"
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => (open ? close() : openMenu(true))}
        onKeyDown={onTriggerKeydown}
      >
        {trigger ?? (
          <>
            {label}
            {hideChevron ? null : (
              <svg className="mgr-menu__chevron" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path d="M4 6.5 8 10.5 12 6.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            )}
          </>
        )}
      </button>

      {open ? (
        <ul ref={menu} className={cx('mgr-menu__list', `mgr-menu__list--${align}`)} role="menu" onKeyDown={onMenuKeydown}>
          {items.map((item) => (
            <Fragment key={item.id}>
              {item.separatorBefore ? <li className="mgr-menu__separator" role="separator" /> : null}
              <li role="none">
                <button
                  className={cx('mgr-menu__item', item.danger && 'mgr-menu__item--danger')}
                  type="button"
                  role="menuitem"
                  disabled={item.disabled}
                  tabIndex={-1}
                  onClick={() => choose(item)}
                >
                  {item.label}
                </button>
              </li>
            </Fragment>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
