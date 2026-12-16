import type { ReactNode } from 'react';

const colourRoles: Array<[string, string]> = [
  ['surface.base', 'the page'],
  ['surface.raised', 'cards and panels'],
  ['surface.sunken', 'table heads, wells'],
  ['surface.hover', 'hover, everywhere'],
  ['text.primary', 'the words that matter'],
  ['text.secondary', 'the words that explain'],
  ['text.tertiary', 'the words that are optional'],
  ['text.disabled', 'the words you cannot use'],
  ['accent.base', 'the one action'],
  ['accent.subtle', 'a selected row or tab'],
  ['border.subtle', 'the line you do not notice'],
  ['border.control', 'the edge of a control'],
  ['border.strong', 'the line that separates'],
  ['border.focus', 'the ring, and only the ring'],
  ['status.danger.ink', 'an error, in words'],
  ['status.success.surface', 'a success, as a wash'],
];

const typeScale: Array<[string, string, string]> = [
  ['--mgr-font-size-xs', '11 px', 'badges, counters, diagnostics'],
  ['--mgr-font-size-sm', '13 px', 'labels, hints, table heads'],
  ['--mgr-font-size-md', '15 px', 'the body of the interface'],
  ['--mgr-font-size-lg', '17 px', 'a panel title'],
  ['--mgr-font-size-xl', '21 px', 'a dialog title'],
  ['--mgr-font-size-2xl', '26 px', 'the one page title'],
];

const space: Array<[string, string, string]> = [
  ['--mgr-space-4', '4 px', 'inside a control'],
  ['--mgr-space-8', '8 px', 'between related things'],
  ['--mgr-space-12', '12 px', 'inside a card'],
  ['--mgr-space-16', '16 px', 'between groups'],
  ['--mgr-space-24', '24 px', 'between sections'],
  ['--mgr-space-40', '40 px', 'between a state and the page'],
];

export function Foundations(): ReactNode {
  return (
    <div className="page" id="top">
      <h1 className="section__title">Foundations</h1>
      <p className="page__intro">
        Nothing here is defined in this package. Every colour, size, radius and duration comes from{' '}
        <span className="mono">@ixaya/manager-design-tokens</span>, the same package the Vue implementation imports: one
        token change is visible in both, and no component here can invent a colour.
      </p>

      <section className="section" id="colour">
        <h2 className="section__title">Colour</h2>
        <p className="section__intent">
          Semantic roles, not hues: a component asks for <span className="mono">text.secondary</span>, never for a blue.
        </p>
        <div className="demo">
          <ul className="swatch">
            {colourRoles.map(([role, meaning]) => (
              <li key={role}>
                <span className="swatch__chip" style={{ backgroundColor: `var(--mgr-color-${role.replace(/\./g, '-')})` }} />
                <span>
                  <span className="mono">--mgr-color-{role.replace(/\./g, '-')}</span> — {meaning}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="type">
        <h2 className="section__title">Type</h2>
        <p className="section__intent">A fixed UI scale, tabular digits for anything that is a number.</p>
        <div className="demo">
          <table className="props">
            <thead>
              <tr>
                <th scope="col">Token</th>
                <th scope="col">Size</th>
                <th scope="col">Where</th>
              </tr>
            </thead>
            <tbody>
              {typeScale.map(([token, size, where]) => (
                <tr key={token}>
                  <td>
                    <code>{token}</code>
                  </td>
                  <td>{size}</td>
                  <td>{where}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section" id="space">
        <h2 className="section__title">Space, shape and motion</h2>
        <p className="section__intent">
          A 4 px grid with named steps, three radii, and elevation reserved for what actually floats.
        </p>
        <div className="demo">
          <table className="props">
            <thead>
              <tr>
                <th scope="col">Token</th>
                <th scope="col">Value</th>
                <th scope="col">Where</th>
              </tr>
            </thead>
            <tbody>
              {space.map(([token, value, where]) => (
                <tr key={token}>
                  <td>
                    <code>{token}</code>
                  </td>
                  <td>{value}</td>
                  <td>{where}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="section__intent">
            Motion is one duration ladder — <span className="mono">--mgr-duration-fast</span>,{' '}
            <span className="mono">--mgr-duration-base</span> — and the tokens package emits a{' '}
            <span className="mono">prefers-reduced-motion</span> block that turns every animation down to 1 ms. These
            components do not animate their panels: the Toast, the modal and the drawer appear immediately, which is the
            reduced-motion behaviour by construction.
          </p>
        </div>
      </section>
    </div>
  );
}
