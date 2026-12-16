/**
 * jsdom, prepared for the same questions the browser asks.
 *
 * React 19 decides whether to warn about `act()` from this global, and the
 * combobox scrolls the active option into view — jsdom has `scrollIntoView` only
 * if we give it one.
 */
(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

if (typeof Element !== 'undefined' && !Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = function scrollIntoView(): void {};
}

if (typeof globalThis.CSS === 'undefined') {
  (globalThis as unknown as { CSS: { escape: (value: string) => string } }).CSS = {
    escape: (value: string) => value.replace(/([^\w-])/g, '\\$1'),
  };
}

/**
 * axe measures text width to tell an icon ligature from a label; jsdom has no 2D
 * context and would print a "Not implemented" stack per run. A stub that answers
 * the two calls it makes keeps the suite quiet without changing any verdict.
 */
if (typeof HTMLCanvasElement !== 'undefined') {
  HTMLCanvasElement.prototype.getContext = function getContext(): unknown {
    return {
      getImageData: () => ({ data: new Uint8ClampedArray(4) }),
      measureText: () => ({ width: 0 }),
      fillText: () => undefined,
      clearRect: () => undefined,
      save: () => undefined,
      restore: () => undefined,
      scale: () => undefined,
      fillRect: () => undefined,
    };
  } as never;
}
