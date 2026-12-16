import { act, type ReactElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import axe from 'axe-core';
import { afterEach } from 'vitest';

let roots: Array<{ root: Root; container: HTMLElement }> = [];

/** Mounts a tree the way a host would, and hands back the container and the root. */
export function mount(ui: ReactElement): { container: HTMLElement; root: Root } {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => {
    root.render(ui);
  });
  const entry = { root, container };
  roots.push(entry);
  return entry;
}

export function unmount(): void {
  for (const entry of roots) {
    act(() => entry.root.unmount());
    entry.container.remove();
  }
  roots = [];
}

afterEach(unmount);

/**
 * axe over the rendered tree. `color-contrast` is off because jsdom does not lay
 * anything out (there is no pixel to measure); the contrast of these tokens is
 * measured in the token package's build and in the browser, over the gallery.
 */
export async function violations(container: HTMLElement): Promise<string[]> {
  const results = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false } },
  });
  return results.violations.map(
    (violation) => `${violation.id}: ${violation.help} (${violation.nodes.map((node) => node.target.join(' ')).join(', ')})`,
  );
}

/** The rendered HTML, for assertions about structure and attributes. */
export function html(container: HTMLElement): string {
  return container.innerHTML;
}

export function query<T extends Element>(container: HTMLElement, selector: string): T | null {
  return container.querySelector<T>(selector);
}

export function queryAll<T extends Element>(container: HTMLElement, selector: string): T[] {
  return Array.from(container.querySelectorAll<T>(selector));
}

/** Clicks with the same act() the renderer used, so the resulting state lands. */
export function click(element: Element | null): void {
  if (!element) throw new Error('click: element not found');
  act(() => {
    (element as HTMLElement).click();
  });
}
