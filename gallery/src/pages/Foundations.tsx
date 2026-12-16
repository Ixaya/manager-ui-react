import { Demo } from '../demo';

const ROLES: Array<{ role: string; variable: string }> = [
  { role: 'Surface · base', variable: '--mgr-color-surface-base' },
  { role: 'Surface · raised', variable: '--mgr-color-surface-raised' },
  { role: 'Surface · sunken', variable: '--mgr-color-surface-sunken' },
  { role: 'Surface · hover', variable: '--mgr-color-surface-hover' },
  { role: 'Border · control', variable: '--mgr-color-border-control' },
  { role: 'Border · strong', variable: '--mgr-color-border-strong' },
  { role: 'Text · primary', variable: '--mgr-color-text-primary' },
  { role: 'Text · secondary', variable: '--mgr-color-text-secondary' },
  { role: 'Text · tertiary', variable: '--mgr-color-text-tertiary' },
  { role: 'Accent · base', variable: '--mgr-color-accent-base' },
  { role: 'Accent · subtle', variable: '--mgr-color-accent-subtle' },
  { role: 'Status · success ink', variable: '--mgr-color-status-success-ink' },
  { role: 'Status · warning ink', variable: '--mgr-color-status-warning-ink' },
  { role: 'Status · danger ink', variable: '--mgr-color-status-danger-ink' },
  { role: 'Status · info ink', variable: '--mgr-color-status-info-ink' },
];

const SPACE = [1, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40];
const TYPE = [
  { name: 'xs', variable: '--mgr-font-size-xs' },
  { name: 'sm', variable: '--mgr-font-size-sm' },
  { name: 'md', variable: '--mgr-font-size-md' },
  { name: 'lg', variable: '--mgr-font-size-lg' },
  { name: 'xl', variable: '--mgr-font-size-xl' },
  { name: '2xl', variable: '--mgr-font-size-2xl' },
];

/**
 * The tokens, not a copy of them: every swatch reads a `var(--mgr-*)` from
 * `@ixaya/manager-design-tokens`, which is the same file the Vue package loads.
 * Switching the theme here switches both implementations at once, because there
 * is only one definition of a colour.
 */
export function FoundationsPage() {
  return (
    <>
      <Demo id="colour" title="Colour roles" component="" detail="Each swatch is the token itself. Light and dark are the same JSON rendered twice; nothing here is a second palette." wide>
        <ul className="gallery-swatches">
          {ROLES.map((entry) => (
            <li key={entry.variable} className="gallery-swatch">
              <span className="gallery-swatch__chip" style={{ backgroundColor: `var(${entry.variable})` }} aria-hidden="true" />
              <span className="gallery-swatch__role">{entry.role}</span>
              <code>{entry.variable}</code>
            </li>
          ))}
        </ul>
      </Demo>

      <Demo id="type" title="Type scale" component="" detail="One family, six sizes, three line heights and two tracking values. A component never sets a size that is not here." wide>
        <ul className="gallery-type">
          {TYPE.map((entry) => (
            <li key={entry.name}>
              <code>{entry.variable}</code>
              <p style={{ fontSize: `var(${entry.variable})`, margin: 0 }}>Manager never shows your password back.</p>
            </li>
          ))}
        </ul>
      </Demo>

      <Demo id="space" title="Space scale" component="" detail="Space is a step, not a number: 1, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40." wide>
        <ul className="gallery-space">
          {SPACE.map((step) => (
            <li key={step}>
              <code>--mgr-space-{step}</code>
              <span className="gallery-space__bar" style={{ width: `var(--mgr-space-${step})` }} aria-hidden="true" />
            </li>
          ))}
        </ul>
      </Demo>

      <Demo id="motion" title="Motion" component="" detail="Three durations and one easing. The spinner is the only thing that loops, and it stops under prefers-reduced-motion." wide>
        <ul className="gallery-type">
          <li>
            <code>--mgr-duration-fast</code>
            <p className="demo__detail">Hover, focus and the menu's 4 px lift.</p>
          </li>
          <li>
            <code>--mgr-duration-base</code>
            <p className="demo__detail">The modal and the drawer fading in.</p>
          </li>
          <li>
            <code>--mgr-duration-spin</code>
            <p className="demo__detail">One turn of the loading ring.</p>
          </li>
        </ul>
      </Demo>
    </>
  );
}
