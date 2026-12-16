import type { ReactNode } from 'react';
import snapshot from '../../parity/vue-api.json';
import registry from '../../parity/registry.json';

const prose = new Map<string, { intent?: string; keyboard?: string[] }>();
for (const group of registry.groups as Array<{ items: Array<Record<string, unknown>> }>) {
  for (const item of group.items) {
    if (typeof item.title === 'string' && item.title.startsWith('Mgr')) {
      prose.set(item.title, { intent: item.intent as string, keyboard: item.keyboard as string[] });
    }
  }
}

const propsOf = new Map<string, Array<{ name: string; type: string; default?: string }>>();
for (const component of snapshot.components) {
  propsOf.set(component.name, component.props as Array<{ name: string; type: string; default?: string }>);
}

/** One documented component: its name, the words it exists for, the demo, and its props. */
export function Section({
  id,
  name,
  intent,
  children,
}: {
  id?: string;
  name: string;
  intent?: string;
  children: ReactNode;
}): ReactNode {
  const text = prose.get(name);
  const props = propsOf.get(name) ?? [];
  return (
    <section className="section" id={id ?? name.replace(/^Mgr/, '').toLowerCase()}>
      <h2 className="section__title">{name}</h2>
      <p className="section__intent">{intent ?? text?.intent}</p>
      <div className="demo">{children}</div>
      {props.length > 0 ? (
        <table className="props">
          <caption>
            Props, from <span className="mono">@ixaya/manager-ui-vue</span> — the same names, the same defaults.
          </caption>
          <thead>
            <tr>
              <th scope="col">Prop</th>
              <th scope="col">Type</th>
              <th scope="col">Default</th>
            </tr>
          </thead>
          <tbody>
            {props.map((prop) => (
              <tr key={prop.name}>
                <td>
                  <code>{prop.name}</code>
                </td>
                <td>
                  <code>{prop.type.replace(/ \| undefined$/, '')}</code>
                </td>
                <td>{prop.default ? <code>{prop.default}</code> : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
      {text?.keyboard?.length ? (
        <>
          <p className="section__label">Keyboard</p>
          <ul>
            {text.keyboard.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </>
      ) : null}
    </section>
  );
}

export function Label({ children }: { children: ReactNode }): ReactNode {
  return <p className="section__label">{children}</p>;
}

export function Contents({ items }: { items: Array<{ id: string; label: string }> }): ReactNode {
  return (
    <ul className="contents">
      {items.map((item) => (
        <li key={item.id}>
          <a href={`#${item.id}`}>{item.label}</a>
        </li>
      ))}
    </ul>
  );
}
