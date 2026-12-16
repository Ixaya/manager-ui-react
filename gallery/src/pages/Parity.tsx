import { useCallback, useRef, useState, type ReactNode } from 'react';

/**
 * The two implementations, side by side, and a button that measures them.
 *
 * Both frames are served from this same origin (the Vue gallery is published as a
 * copy under `/vue/`), so the page can read the rendered tree of each one and
 * compare computed styles element by element. That is the difference between
 * "the same design language" as a claim and as a number.
 */
const SELECTORS = [
  '.mgr-label',
  '.mgr-input',
  '.mgr-input__native',
  '.mgr-hint',
  '.mgr-error',
  '.mgr-select__native',
  '.mgr-combobox__control',
  '.mgr-combobox__input',
  '.mgr-radio__dot',
  '.mgr-checkbox__box',
  '.mgr-textarea__native',
  '.mgr-upload__zone',
  '.mgr-radio-group__legend',
  '.mgr-button--primary',
  '.mgr-field',
];

const PROPERTIES = [
  'color',
  'backgroundColor',
  'borderTopColor',
  'borderTopWidth',
  'borderRadius',
  'fontSize',
  'fontWeight',
  'fontFamily',
  'height',
  'paddingTop',
  'paddingLeft',
] as const;

interface Row {
  selector: string;
  property: string;
  vue: string;
  react: string;
  same: boolean;
}

export function Parity(): ReactNode {
  const vueFrame = useRef<HTMLIFrameElement | null>(null);
  const reactFrame = useRef<HTMLIFrameElement | null>(null);
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const measure = useCallback(() => {
    setError(null);
    const vue = vueFrame.current?.contentDocument;
    const react = reactFrame.current?.contentDocument;
    if (!vue || !react) {
      setError('One of the two frames is not readable: both have to come from the same origin.');
      return;
    }
    const collected: Row[] = [];
    for (const selector of SELECTORS) {
      const left = vue.querySelector(selector);
      const right = react.querySelector(selector);
      if (!left || !right) continue;
      const a = vue.defaultView?.getComputedStyle(left);
      const b = react.defaultView?.getComputedStyle(right);
      if (!a || !b) continue;
      for (const property of PROPERTIES) {
        const va = a[property];
        const vb = b[property];
        collected.push({ selector, property, vue: va, react: vb, same: va === vb });
      }
    }
    setRows(collected);
  }, []);

  const total = rows?.length ?? 0;
  const equal = rows?.filter((row) => row.same).length ?? 0;
  const different = rows?.filter((row) => !row.same) ?? [];

  return (
    <div className="page" id="top">
      <h1 className="section__title">Parity</h1>
      <p className="page__intro">
        The same form, rendered by <span className="mono">@ixaya/manager-ui-vue</span> and by{' '}
        <span className="mono">@ixaya/manager-ui-react</span>, at the same width. The numbers come from the two live
        documents, read property by property.
      </p>

      <p className="note">
        The Vue frame is the published gallery of <span className="mono">@ixaya/manager-ui-vue</span> (a static copy
        served from this site), scrolled to its form. The React frame is this gallery&apos;s own{' '}
        <span className="mono">#/forms</span>. Both load the same token package; the component stylesheet is the same CSS,
        rule for rule.
      </p>

      <div className="row">
        <button className="masthead__theme" type="button" onClick={measure}>
          Measure both documents
        </button>
        {total > 0 ? (
          <span className="mono">
            {equal} of {total} computed properties are identical, {different.length} differ
          </span>
        ) : null}
      </div>

      {error ? <p className="form__bad">{error}</p> : null}

      {rows ? (
        <pre className="parity__result">
          {different.length === 0
            ? `All ${total} compared properties are identical in the two implementations.`
            : different.map((row) => `${row.selector} ${row.property}: vue=${row.vue} · react=${row.react}`).join('\n')}
        </pre>
      ) : null}

      <div className="parity">
        <div className="parity__panel">
          <p className="section__label">@ixaya/manager-ui-vue — published gallery</p>
          <iframe ref={vueFrame} className="parity__frame" src="./vue/?theme=light#/forms/form-field" title="The Vue implementation" />
        </div>
        <div className="parity__panel">
          <p className="section__label">@ixaya/manager-ui-react — this gallery</p>
          <iframe ref={reactFrame} className="parity__frame" src="./index.html?embed=forms&theme=light" title="The React implementation" />
        </div>
      </div>
    </div>
  );
}
