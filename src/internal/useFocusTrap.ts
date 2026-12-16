import { useEffect, type RefObject } from 'react';

const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

/**
 * Keeps keyboard focus inside a floating panel while it is open, and gives it
 * back to whatever opened it when it closes. The modal, the drawer and the menu
 * need the same three promises — focus enters, Tab cannot leave, focus returns —
 * and `aria-modal` alone does not keep Tab inside.
 */
export function useFocusTrap(container: RefObject<HTMLElement | null>, active: boolean): void {
  useEffect(() => {
    if (!active) return undefined;
    const panel = container.current;
    const returnTo = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;

    /**
     * Visible enough to receive focus. `offsetParent` is not used: it is always
     * null in jsdom and unreliable inside fixed-position panels.
     */
    const isVisible = (element: HTMLElement): boolean => {
      if (element.hidden) return false;
      if (typeof getComputedStyle !== 'function') return true;
      const style = getComputedStyle(element);
      return style.display !== 'none' && style.visibility !== 'hidden';
    };

    const focusable = (): HTMLElement[] =>
      Array.from(panel?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []).filter(isVisible);

    const onKeydown = (event: KeyboardEvent): void => {
      if (event.key !== 'Tab') return;
      const items = focusable();
      if (items.length === 0) {
        event.preventDefault();
        panel?.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement as HTMLElement | null;
      if (first === undefined || last === undefined) return;
      if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && (current === first || !panel?.contains(current))) {
        event.preventDefault();
        last.focus();
      }
    };

    document.body.style.overflow = 'hidden';
    // Focus the panel, not the first control inside it. In a destructive dialog
    // the first control is usually "close", and a person who pressed Enter to
    // open it must not land on the thing that cancels their work. The panel
    // carries the title, so its name is announced first.
    panel?.focus();
    document.addEventListener('keydown', onKeydown, true);

    return () => {
      document.removeEventListener('keydown', onKeydown, true);
      document.body.style.overflow = previousOverflow;
      if (returnTo && document.contains(returnTo)) returnTo.focus();
    };
  }, [container, active]);
}
