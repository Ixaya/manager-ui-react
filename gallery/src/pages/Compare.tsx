import { useState } from 'react';
import { MgrButton } from '@ixaya/manager-ui-react';
import report from '../../public/compare/styles.json';
import { Demo } from '../demo';
import { CustomerForm } from './Forms';

const VUE_GALLERY = 'https://manager-ui-vue.pages.dev/?theme=light#/forms/form-field';

interface Run {
  width: number;
  theme: string;
  form_pinned_width: number | null;
  selectors_present_in_both: number;
  properties_per_selector: number;
  cells_compared: number;
  cells_identical: number;
  differing_selectors: unknown[];
}

const REPORT = report as unknown as {
  generatedBy: string;
  reactBase: string;
  vueBase: string;
  runs: Run[];
  identical_runs: number;
  runs_total: number;
};

/**
 * The same form, two implementations, side by side — and the measurement that
 * says the look is the same instead of claiming it.
 *
 * Left: this package, live, typed into like any other form. Right: the published
 * Vue gallery, in a frame, on the same section. Underneath: the two captures and
 * the computed styles of every part of the form, compared property by property by
 * `gallery/compare/styles.mjs`, which fails if one of them differs.
 */
export function ComparePage() {
  const [reload, setReload] = useState(0);
  const allIdentical = REPORT.identical_runs === REPORT.runs_total;

  return (
    <>
      <Demo
        id="same-form"
        title="The customer form, in both stacks"
        component="MgrFormField"
        detail="Same markup, same classes, same tokens: the CSS of this package is lifted from the Vue one, so a change of colour is a change in both at once."
        wide
      >
        <div className="compare__grid">
          <div className="compare__side">
            <p className="compare__label">React 19 — this package, live</p>
            <CustomerForm />
          </div>
          <div className="compare__side">
            <p className="compare__label">Vue 3 — @ixaya/manager-ui-vue 0.1.0, in a frame</p>
            <iframe
              key={reload}
              className="compare__frame"
              src={VUE_GALLERY}
              title="The Vue implementation of the same customer form"
              loading="lazy"
            />
            <div className="row">
              <MgrButton size="sm" variant="secondary" onClick={() => setReload((value) => value + 1)}>
                Reload the Vue frame
              </MgrButton>
              <MgrButton size="sm" variant="ghost" onClick={() => window.open(VUE_GALLERY, '_blank', 'noopener')}>
                Open it in a new tab
              </MgrButton>
            </div>
          </div>
        </div>
      </Demo>

      <Demo
        id="measured"
        title="Same look, measured"
        component="MgrFormField"
        detail="Every part of that form, in both implementations, in the same browser at the same width and the same theme. One differing value fails the script that writes this table."
        wide
      >
        <div className="gallery-table">
          <table>
            <caption>
              Computed styles compared by <code>{REPORT.generatedBy}</code>: {REPORT.reactBase} against {REPORT.vueBase}.
            </caption>
            <thead>
              <tr>
                <th scope="col">Viewport</th>
                <th scope="col">Theme</th>
                <th scope="col">Form width</th>
                <th scope="col">Elements in both</th>
                <th scope="col">Properties each</th>
                <th scope="col">Values compared</th>
                <th scope="col">Identical</th>
              </tr>
            </thead>
            <tbody>
              {REPORT.runs.map((run) => (
                <tr key={`${run.width}-${run.theme}`}>
                  <td>{run.width} px</td>
                  <td>{run.theme}</td>
                  <td>{run.form_pinned_width ? `${run.form_pinned_width} px` : 'fluid'}</td>
                  <td>{run.selectors_present_in_both}</td>
                  <td>{run.properties_per_selector}</td>
                  <td>{run.cells_compared}</td>
                  <td>
                    {run.cells_identical}
                    {run.cells_identical === run.cells_compared
                      ? ''
                      : ` — ${run.differing_selectors.length} element(s) differ`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="demo__detail">
            {allIdentical
              ? `All ${REPORT.runs_total} runs identical: ${REPORT.runs.map((run) => run.cells_identical).join(' + ')} computed values, no difference to explain.`
              : `${REPORT.runs_total - REPORT.identical_runs} of ${REPORT.runs_total} runs differ — see the table.`}
          </p>
        </div>

        <div className="compare__shots">
          <figure className="compare__shot">
            <img src="./compare/react-1440-light.png" alt="The customer form rendered by @ixaya/manager-ui-react at 1440 px wide." />
            <figcaption>React 19 — @ixaya/manager-ui-react 0.1.0</figcaption>
          </figure>
          <figure className="compare__shot">
            <img src="./compare/vue-1440-light.png" alt="The same customer form rendered by @ixaya/manager-ui-vue at 1440 px wide." />
            <figcaption>Vue 3 — @ixaya/manager-ui-vue 0.1.0</figcaption>
          </figure>
        </div>
      </Demo>
    </>
  );
}
