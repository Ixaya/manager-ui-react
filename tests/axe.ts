import axe from 'axe-core';

/**
 * One accessibility check per component, run with axe-core.
 *
 * What is disabled, and why — the honest list, identical to the Vue package so
 * the two implementations are held to the same bar:
 *   - color-contrast: jsdom has no layout or paint, so axe reports "incomplete"
 *     for every pair. Contrast is not skipped: it is measured on the token file
 *     by @ixaya/manager-design-tokens' build gate (29 pairs × 2 modes) and again
 *     on the built gallery in the browser. Doing it here would be theatre.
 *   - Document-level rules (region, landmark-one-main, page-has-heading-one,
 *     html-has-lang, document-title): a component mounted alone is not a page,
 *     and demanding a landmark inside a button would teach the wrong lesson.
 */
const DISABLED = {
  'color-contrast': { enabled: false },
  region: { enabled: false },
  'landmark-one-main': { enabled: false },
  'page-has-heading-one': { enabled: false },
  'html-has-lang': { enabled: false },
  'document-title': { enabled: false },
  'landmark-unique': { enabled: false },
  bypass: { enabled: false },
};

export interface AxeVerdict {
  id: string;
  impact: string | null | undefined;
  help: string;
  nodes: string[];
}

/**
 * Runs axe over `scope` (defaults to the whole body, so teleported dialogs are
 * covered too) and returns the violations as plain data.
 */
export async function axeViolations(scope?: HTMLElement): Promise<AxeVerdict[]> {
  const target = scope ?? document.body;
  const results = await axe.run(target, { rules: DISABLED });
  return results.violations.map((violation) => ({
    id: violation.id,
    impact: violation.impact,
    help: violation.help,
    nodes: violation.nodes.map((node) => node.target.join(' ')),
  }));
}
