/*
 * Test harness: nothing polyfilled except what jsdom lacks.
 *
 * `matchMedia` is used by nothing in the library (the components read tokens
 * through CSS), but the gallery's theme switch asks for it, and a test that
 * mounts a gallery page should not crash on it.
 */
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

afterEach(() => {
  cleanup();
});

if (typeof window !== 'undefined' && !window.matchMedia) {
  window.matchMedia = ((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  })) as typeof window.matchMedia;
}
