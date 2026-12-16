import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import type { ReactElement } from 'react';
import {
  MgrBadge,
  MgrButton,
  MgrCard,
  MgrCheckbox,
  MgrCombobox,
  MgrFormField,
  MgrInput,
  MgrMenu,
  MgrModuleCard,
  MgrModuleSlot,
  MgrRadio,
  MgrRadioGroup,
  MgrSelect,
  MgrSpinner,
  MgrState,
  MgrTable,
  MgrTabs,
  MgrUpload,
  type BadgeTone,
  type ButtonVariant,
  type ControlSize,
} from '../src';
import { mount } from './helpers';

const stylesheet = readFileSync(path.join(process.cwd(), 'src/styles/components.css'), 'utf8');
const defined = new Set([...stylesheet.matchAll(/\.(mgr-[a-z0-9_-]+)/g)].map((match) => match[1]));

/**
 * State classes that carry no rule of their own, exactly as in the Vue
 * implementation: the default look of the component is the base class, and the
 * modifier is there so a host can hook it. They are listed so a *new* one — a typo
 * — still fails.
 */
const NO_RULE_OF_ITS_OWN = new Set([
  'mgr-badge--neutral',
  'mgr-spinner--sm',
  'mgr-spinner--md',
  'mgr-spinner--lg',
  'mgr-input--md',
  'mgr-select--md',
  'mgr-combobox__control--md',
  'mgr-module--enabled',
  'mgr-module--disabled',
  'mgr-module--unchecked',
  'mgr-slot--nav',
  'mgr-slot--list',
]);

const sizes: ControlSize[] = ['sm', 'md', 'lg'];
const variants: ButtonVariant[] = ['primary', 'secondary', 'ghost', 'danger'];
const tones: BadgeTone[] = ['neutral', 'success', 'warning', 'danger', 'info'];

const matrix: Array<[string, ReactElement]> = [
  ...variants.flatMap((variant) => sizes.map((size) => [`MgrButton ${variant} ${size}`, <MgrButton variant={variant} size={size}>{size}</MgrButton>] as [string, ReactElement])),
  ['MgrButton block icon', <MgrButton block iconOnly aria-label="Add" />],
  ['MgrButton loading', <MgrButton loading>Busy</MgrButton>],
  ...tones.map((tone) => [`MgrBadge ${tone}`, <MgrBadge tone={tone} dot>{tone}</MgrBadge>] as [string, ReactElement]),
  ...sizes.map((size) => [`MgrInput ${size} invalid disabled numeric`, <MgrInput aria-label="x" size={size} invalid disabled numeric />] as [string, ReactElement]),
  ['MgrInput prefix suffix', <MgrInput aria-label="x" prefix="$" suffix="MXN" />],
  ...sizes.map((size) => [`MgrSelect ${size}`, <MgrSelect aria-label="x" size={size}><option>a</option></MgrSelect>] as [string, ReactElement]),
  ['MgrSelect disabled', <MgrSelect aria-label="x" disabled><option>a</option></MgrSelect>],
  ...sizes.map((size) => [`MgrCombobox ${size} invalid disabled`, <MgrCombobox options={[{ value: 'a', label: 'A' }]} size={size} invalid disabled />] as [string, ReactElement]),
  ['MgrCard interactive flush', <MgrCard interactive padding="none" title="t" />],
  ['MgrCheckbox disabled', <MgrCheckbox disabled>Off</MgrCheckbox>],
  ['MgrRadioGroup disabled', <MgrRadioGroup legend="l" disabled><MgrRadio value="a">A</MgrRadio></MgrRadioGroup>],
  ...sizes.map((size) => [`MgrSpinner ${size}`, <MgrSpinner size={size} />] as [string, ReactElement]),
  ...(['empty', 'loading', 'error', 'forbidden'] as const).map((variant) => [`MgrState ${variant}`, <MgrState variant={variant} permission="x.y" />] as [string, ReactElement]),
  ['MgrState dense', <MgrState variant="empty" dense />],
  ['MgrTable compact', <MgrTable columns={[{ key: 'a', label: 'A', numeric: true, align: 'end' }]} rows={[{ id: 1, a: 2 }]} density="compact" stickyHeader={false} />],
  ['MgrTabs with badge', <MgrTabs tabs={[{ id: 'a', label: 'A', badge: 2 }]} defaultValue="a">body</MgrTabs>],
  ['MgrMenu end', <MgrMenu items={[{ id: 'a', label: 'A' }]} align="end" hideChevron />],
  ...(['enabled', 'disabled', 'invalid', 'unchecked'] as const).map(
    (state) =>
      [
        `MgrModuleCard ${state}`,
        <MgrModuleCard module={{ name: 'm', contract: 1, title: 'M', description: 'd', license: 'MIT', state, provides: { p: ['c'] } }} />,
      ] as [string, ReactElement],
  ),
  ['MgrModuleSlot nav', <MgrModuleSlot slot="s" registry={{ slots: { s: [{ id: 'a', label: 'A', href: '/a', module: 'm' }] } }} />],
  ['MgrModuleSlot list', <MgrModuleSlot slot="s" registry={{ slots: {} }} variant="list" emptyText="empty" />],
  ['MgrModuleSlot inline', <MgrModuleSlot slot="s" registry={{ slots: { s: [{ id: 'a', label: 'A', module: 'm' }] } }} variant="inline" />],
  ['MgrUpload invalid', <MgrUpload invalid hint="h" />],
  ['MgrFormField error', <MgrFormField label="l" hint="h" error="e"><MgrInput /></MgrFormField>],
];

describe('class vocabulary', () => {
  const rendered = new Map<string, Set<string>>();

  for (const [label, element] of matrix) {
    const { container } = mount(element);
    const classes = new Set<string>();
    for (const node of [container, ...Array.from(container.querySelectorAll('*'))]) {
      const list = (node as Element).getAttribute?.('class');
      if (!list) continue;
      for (const name of list.split(/\s+/)) if (name) classes.add(name);
    }
    rendered.set(label, classes);
  }

  it('every class a component renders is a class the stylesheet styles', () => {
    const unknown: string[] = [];
    for (const [label, classes] of rendered) {
      for (const name of classes) {
        if (!name.startsWith('mgr-')) continue;
        if (!defined.has(name) && !NO_RULE_OF_ITS_OWN.has(name)) unknown.push(`${label}: ${name}`);
      }
    }
    expect(unknown).toEqual([]);
  });

  it('no component renders a class outside the mgr- vocabulary', () => {
    const strays: string[] = [];
    for (const [label, classes] of rendered) {
      for (const name of classes) if (!name.startsWith('mgr-')) strays.push(`${label}: ${name}`);
    }
    expect(strays).toEqual([]);
  });

  it('the matrix really covers the variants (a smoke check on this test)', () => {
    const all = new Set<string>();
    for (const classes of rendered.values()) for (const name of classes) all.add(name);
    for (const expected of ['mgr-button--danger', 'mgr-badge--warning', 'mgr-state--dense', 'mgr-input--numeric', 'mgr-table--compact']) {
      expect(all.has(expected)).toBe(true);
    }
    expect(all.size).toBeGreaterThan(100);
  });
});
