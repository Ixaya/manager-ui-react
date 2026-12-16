import { Fragment, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../internal/cx';
import { useClickOutside } from '../internal/useClickOutside';
import { useEnterTransition } from '../internal/useEnterTransition';
import type { MenuItem } from '../types';
import '../styles/parts.css';
import '../styles/MgrMenu.css';

export interface MgrMenuProps {
  items: MenuItem[];
  /** Text of the trigger button. Use the `trigger` prop for anything richer. */
  label?: string;
  /** Vue's `#trigger` slot. */
  trigger?: ReactNode;
  align?: 'start' | 'end';
  /** Hides the chevron when the trigger is an icon. */
  hideChevron?: boolean;
  onSelect?: (id: string) => void;
  className?: string;
}

/**
 * A menu button with roving focus.
 *
 * Down, Enter and Space open it and land on the first item; Up opens it and lands
 * on the last; Escape closes it and gives focus back to the trigger, because a
 * menu that keeps focus when it disappears leaves the keyboard user nowhere.
 */
export function MgrMenu({
  items,
  label = 'Actions',
  trigger,
  align = 'start',
  hideChevron = false,
  onSelect,
  className,
}: MgrMenuProps) {
  const root = useRef<HTMLDivElement>(null);
  const triggerElement = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [focusOnOpen, setFocusOnOpen] = useState<'first' | 'last' | 'none'>('none');
  const enter = useEnterTransition(open, 'mgr-menu');

  useClickOutside(root, open, () => close(false), triggerElement);

  const menuButtons = (): HTMLButtonElement[] =>
    Array.from(menu.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not([disabled])') ?? []);

  useEffect(() => {
    if (!open) return;
    const buttons = menuButtons();
    if (focusOnOpen === 'first') buttons[0]?.focus();
    if (focusOnOpen === 'last') buttons[buttons.length - 1]?.focus();
    setFocusOnOpen('none');
  }, [open, focusOnOpen]);

  function openMenu(focus: 'first' | 'last' | 'none'): void {
    if (open) return;
    setOpen(true);
    setFocusOnOpen(focus);
  }

  function close(returnFocus = true): void {
    if (!open) return;
    setOpen(false);
    if (returnFocus) triggerElement.current?.focus();
  }

  function moveFocus(index: number): void {
    const buttons = menuButtons();
    if (buttons.length === 0) return;
    const next = (index + buttons.length) % buttons.length;
    buttons[next]?.focus();
  }

  function onMenuKeydown(event: KeyboardEvent<HTMLUListElement>): void {
    const buttons = menuButtons();
    const current = buttons.indexOf(document.activeElement as HTMLButtonElement);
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
        moveFocus(buttons.length - 1);
        break;
      case 'Escape':
        event.preventDefault();
        close();
        break;
      case 'Tab':
        close(false);
        break;
    }
  }

  function choose(item: MenuItem): void {
    if (item.disabled) return;
    onSelect?.(item.id);
    close();
  }

  function onTriggerKeydown(event: KeyboardEvent<HTMLButtonElement>): void {
    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      if (!open) {
        event.preventDefault();
        openMenu('first');
      }
    }
    if (event.key === 'ArrowUp' && !open) {
      event.preventDefault();
      openMenu('last');
    }
  }

  return (
    <div ref={root} className={cx('mgr-menu', className)}>
      <button
        ref={triggerElement}
        className="mgr-menu__trigger"
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => (open ? close() : openMenu('first'))}
        onKeyDown={onTriggerKeydown}
      >
        {trigger ?? (
          <>
            {label}
            {!hideChevron && (
              <svg className="mgr-menu__chevron" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path d="M4 6.5 8 10.5 12 6.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            )}
          </>
        )}
      </button>

      {open && (
        <ul
          ref={menu}
          className={cx('mgr-menu__list', `mgr-menu__list--${align}`, enter)}
          role="menu"
          onKeyDown={onMenuKeydown}
        >
          {items.map((item) => (
            <Fragment key={item.id}>
              {item.separatorBefore && <li className="mgr-menu__separator" role="separator" />}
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
      )}
    </div>
  );
}
