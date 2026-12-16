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
 * back to whatever opened it when it closes.
 *
 * Why a hook and not a per-component hack: the modal, the drawer and the menu all
 * need the same three promises (focus enters, Tab cannot leave, focus returns),
 * and `aria-modal` alone does not keep Tab inside.
 */
export function useFocusTrap(container: RefObject<HTMLElement | null>, active: boolean): void {
  useEffect(() => {
    if (!active || typeof document === 'undefined') return;

    const returnTo = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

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
      Array.from(container.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []).filter(isVisible);

    function onKeydown(event: KeyboardEvent): void {
      if (event.key !== 'Tab') return;
      const items = focusable();
      if (items.length === 0) {
        event.preventDefault();
        container.current?.focus();
        return;
      }
      const first = items[0] as HTMLElement;
      const last = items[items.length - 1] as HTMLElement;
      const current = document.activeElement as HTMLElement | null;
      if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && (current === first || !container.current?.contains(current))) {
        event.preventDefault();
        last.focus();
      }
    }

    // Focus the panel, not the first control inside it. In a destructive dialog
    // the first control is usually "close", and a person who pressed Enter to
    // open it must not land on the thing that cancels their work. The panel
    // carries the title, so its name is announced first.
    container.current?.focus();
    document.addEventListener('keydown', onKeydown, true);

    return () => {
      document.removeEventListener('keydown', onKeydown, true);
      document.body.style.overflow = previousOverflow;
      if (returnTo && document.contains(returnTo)) returnTo.focus();
    };
  }, [active, container]);
}
