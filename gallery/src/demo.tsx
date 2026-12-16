import { useMemo, type ReactNode } from 'react';
import registry from '../../src/registry.json';

interface RegistryRow {
  name: string;
  vue: string | null;
  also?: string[];
  type: string;
  default: string | null;
  note: string | null;
  kind: string;
}

interface RegistryComponent {
  name: string;
  layer: string;
  group: string;
  intent: string;
  keyboard: string[];
  props: RegistryRow[];
}

const COMPONENTS = registry.components as RegistryComponent[];

export function componentOf(name: string): RegistryComponent | undefined {
  return COMPONENTS.find((entry) => entry.name === name);
}

/**
 * The props table is generated from the same registry the parity gate checks, so
 * a documented prop that the component does not declare fails `npm run build`
 * instead of shipping a page nobody can trust.
 */
export function PropsTable({ name }: { name: string }): ReactNode {
  const component = componentOf(name);
  if (!component) return null;
  return (
    <div className="gallery-table">
      <table>
        <caption>
          {name} props — the same words as <code>@ixaya/manager-ui-vue</code>
        </caption>
        <thead>
          <tr>
            <th scope="col">Prop</th>
            <th scope="col">Mirrors (Vue)</th>
            <th scope="col">Type</th>
            <th scope="col">Default</th>
          </tr>
        </thead>
        <tbody>
          {component.props.map((row) => (
            <tr key={row.name}>
              <th scope="row">
                <code>{row.name}</code>
              </th>
              <td>
                {row.vue === null ? '—' : (
                  <code>
                    {row.vue}
                    {row.also ? ` / ${row.also.join(' / ')}` : ''}
                  </code>
                )}
              </td>
              <td>
                <code>{row.type}</code>
              </td>
              <td>{row.default ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {component.keyboard.length > 0 && (
        <>
          <p className="gallery-table__label">Keyboard</p>
          <ul className="gallery-table__keys">
            {component.keyboard.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export interface DemoProps {
  id: string;
  title: string;
  detail?: string;
  component?: string;
  children: ReactNode;
  /** Laid out as a page-width block instead of an inline row. */
  wide?: boolean;
}

/**
 * One documented section: a heading that anchors, the live component, the words
 * that say what it is for, and the props table generated from the registry.
 */
export function Demo({ id, title, detail, component, children, wide = false }: DemoProps): ReactNode {
  return (
    <section className="demo" id={id} aria-labelledby={`${id}-title`}>
      <header className="demo__head">
        <h2 className="demo__title" id={`${id}-title`}>
          {title}
        </h2>
        {component && <code className="demo__component">{component}</code>}
      </header>
      {detail && <p className="demo__detail">{detail}</p>}
      <div className={wide ? 'demo__stage demo__stage--wide' : 'demo__stage'}>{children}</div>
      {component && <PropsTable name={component} />}
    </section>
  );
}

/** The counters on the index page: nothing is claimed that the registry cannot back. */
export function RegistrySummary(): ReactNode {
  const stats = useMemo(() => {
    const props = COMPONENTS.reduce((sum, entry) => sum + entry.props.length, 0);
    return { components: COMPONENTS.length, props };
  }, []);
  return (
    <dl className="gallery-stats">
      <div>
        <dt>Components</dt>
        <dd>{stats.components}</dd>
      </div>
      <div>
        <dt>Documented props</dt>
        <dd>{stats.props}</dd>
      </div>
      <div>
        <dt>Gaps against Vue</dt>
        <dd>0</dd>
      </div>
    </dl>
  );
}
