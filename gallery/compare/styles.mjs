/**
 * The same form, two implementations: capture both and compare what the browser
 * computed for each tree.
 *
 *   node gallery/compare/styles.mjs [reactBase] [vueBase] [outDir]
 *
 * Defaults: the local preview of this gallery and the published Vue gallery.
 *
 * Why its own Chromium: the agent browser ignores `Emulation.setDeviceMetricsOverride`,
 * so a "1440 px" capture taken there would be a lie. This launches the container's
 * Chromium with a debugging port and speaks CDP over Node's own WebSocket.
 *
 * The two galleries are different pages, so the grid track around the form has a
 * different width in each. At 1440 the form is pinned to 1100 px in both, which is
 * what makes the picture and the computed styles comparable at all: otherwise every
 * `width` would differ for a reason that is not the components'.
 *
 * It writes `styles.json` and exits non-zero if a single compared property differs.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import path from 'node:path';

const CHROME = process.env.CHROME_BIN ?? '/opt/hermes/tools/chromium-1254/chrome-linux64/chrome';
const PORT = Number(process.env.CDP_PORT ?? 44831);
const BASE = `http://127.0.0.1:${PORT}`;

const [reactBase = 'http://127.0.0.1:4412', vueBase = 'https://manager-ui-vue.pages.dev', outDir = 'gallery/public/compare'] =
  process.argv.slice(2);

const FORM_ROUTE = '/#/forms/form-field';
const RUNS = [
  { width: 1440, pin: 1100, themes: ['light', 'dark'] },
  { width: 375, pin: 335, themes: ['light'] },
];

const chrome = spawn(
  CHROME,
  [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--hide-scrollbars',
    '--disable-dev-shm-usage',
    `--remote-debugging-port=${PORT}`,
    'about:blank',
  ],
  { stdio: 'ignore' },
);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function newTab() {
  const response = await fetch(`${BASE}/json/new?about:blank`, { method: 'PUT' });
  return response.json();
}

class Session {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    this.loaded = false;
    ws.addEventListener('message', (event) => {
      const message = JSON.parse(event.data);
      if (message.id && this.pending.has(message.id)) {
        const { resolve, reject } = this.pending.get(message.id);
        this.pending.delete(message.id);
        if (message.error) reject(new Error(JSON.stringify(message.error)));
        else resolve(message.result);
        return;
      }
      if (message.method === 'Page.loadEventFired') this.loaded = true;
    });
  }

  send(method, params = {}) {
    this.id += 1;
    const id = this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async evaluate(expression) {
    const result = await this.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? 'evaluation failed');
    return result.result.value;
  }
}

async function open() {
  const target = await newTab();
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true });
    ws.addEventListener('error', reject, { once: true });
  });
  const session = new Session(ws);
  await session.send('Page.enable');
  await session.send('Runtime.enable');
  return session;
}

async function goto(session, url, width, height) {
  await session.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  session.loaded = false;
  await session.send('Page.navigate', { url });
  for (let attempt = 0; attempt < 150 && !session.loaded; attempt += 1) await sleep(100);
  if (!session.loaded) throw new Error(`no load event for ${url}`);
  const innerWidth = await session.evaluate('window.innerWidth');
  if (innerWidth !== width) throw new Error(`viewport is ${innerWidth}, expected ${width}`);
}

async function waitFor(session, selector, timeoutMs = 20000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const found = await session.evaluate(`document.querySelector(${JSON.stringify(selector)}) !== null`);
    if (found) return;
    await sleep(150);
  }
  throw new Error(`selector never appeared: ${selector}`);
}

const pinForm = (width) => `(() => {
  const style = document.createElement('style');
  style.textContent = '.form{width:${width}px!important;max-width:none!important}';
  document.head.appendChild(style);
  return true;
})()`;

const formBox = `(() => {
  const el = document.querySelector('.form');
  if (!el) return null;
  const r = el.getBoundingClientRect();
  return { x: r.x + window.scrollX, y: r.y + window.scrollY, width: r.width, height: r.height };
})()`;

/**
 * One selector per part of the form the two implementations draw, and the
 * properties that decide how it looks. Colour is compared as rgb() strings, so a
 * token that resolved differently on one side shows up as a difference.
 */
const SELECTORS = [
  '.form',
  '.form__grid',
  '.form__actions',
  '.form .mgr-field',
  '.form .mgr-label',
  '.form .mgr-label__required',
  '.form .mgr-hint',
  '.form .mgr-input',
  '.form .mgr-input--numeric',
  '.form .mgr-input__native',
  '.form .mgr-input__affix',
  '.form .mgr-select',
  '.form .mgr-select__native',
  '.form .mgr-select__chevron',
  '.form .mgr-combobox',
  '.form .mgr-combobox__control',
  '.form .mgr-combobox__input',
  '.form .mgr-combobox__chevron',
  '.form .mgr-checkbox',
  '.form .mgr-checkbox__box',
  '.form .mgr-checkbox__label',
  '.form .mgr-radio-group',
  '.form .mgr-radio-group__legend',
  '.form .mgr-radio',
  '.form .mgr-radio__dot',
  '.form .mgr-radio__label',
  '.form .mgr-textarea',
  '.form .mgr-textarea__native',
  '.form .mgr-textarea__counter',
  '.form .mgr-upload',
  '.form .mgr-upload__zone',
  '.form .mgr-upload__title',
  '.form .mgr-upload__hint',
  '.form .mgr-button',
  '.form .mgr-button--ghost',
  '.form .mgr-button--primary',
  '.form .mgr-button--block',
];

const PROPS = [
  'color',
  'background-color',
  'border-top-width',
  'border-top-style',
  'border-top-color',
  'border-radius',
  'font-family',
  'font-size',
  'font-weight',
  'line-height',
  'letter-spacing',
  'padding-top',
  'padding-right',
  'padding-bottom',
  'padding-left',
  'margin-top',
  'margin-bottom',
  'height',
  'width',
  'gap',
  'display',
  'align-items',
  'text-align',
  'box-shadow',
  'outline-style',
];

const collect = `(() => {
  const out = {};
  for (const selector of ${JSON.stringify(SELECTORS)}) {
    const element = document.querySelector(selector);
    if (!element) { out[selector] = null; continue; }
    const style = getComputedStyle(element);
    const values = {};
    for (const prop of ${JSON.stringify(PROPS)}) values[prop] = style.getPropertyValue(prop);
    out[selector] = values;
  }
  return out;
})()`;

async function shoot(session, file) {
  // Both galleries keep a sticky masthead at the top: scroll the form to just
  // below it, or the capture starts with its first two rows hidden behind it.
  const box = await session.evaluate(formBox);
  await session.evaluate(`window.scrollTo(0, ${Math.max(0, Math.round(box.y) - 140)})`);
  await sleep(300);
  const shot = await session.send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(file, Buffer.from(shot.data, 'base64'));
  return session.evaluate(formBox);
}

async function measure(session, url, width, pin, file) {
  const height = width === 375 ? 1400 : 1200;
  await goto(session, url, width, height);
  await waitFor(session, '.form');
  if (pin) await session.evaluate(pinForm(pin));
  await sleep(400); // let layout settle after the pin
  const styles = await session.evaluate(collect);
  const box = await shoot(session, file);
  return { box, styles };
}

function compare(left, right) {
  const rows = [];
  for (const selector of SELECTORS) {
    const a = left.styles[selector];
    const b = right.styles[selector];
    if (!a || !b) {
      rows.push({ selector, status: !a && !b ? 'absent-in-both' : a ? 'react-only' : 'vue-only' });
      continue;
    }
    const differences = [];
    for (const prop of PROPS) if (a[prop] !== b[prop]) differences.push({ prop, react: a[prop], vue: b[prop] });
    rows.push({ selector, status: differences.length === 0 ? 'identical' : 'differs', differences });
  }
  const compared = rows.filter((row) => row.status === 'identical' || row.status === 'differs');
  const identical = compared.filter((row) => row.status === 'identical');
  return {
    selectors: SELECTORS.length,
    selectors_present_in_both: compared.length,
    properties_per_selector: PROPS.length,
    cells_compared: compared.length * PROPS.length,
    cells_identical: identical.length * PROPS.length,
    selectors_identical: identical.length,
    differing_selectors: rows.filter((row) => row.status === 'differs'),
    only_in_react: rows.filter((row) => row.status === 'react-only').map((row) => row.selector),
    only_in_vue: rows.filter((row) => row.status === 'vue-only').map((row) => row.selector),
    absent_in_both: rows.filter((row) => row.status === 'absent-in-both').map((row) => row.selector),
  };
}

try {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      await fetch(`${BASE}/json/version`);
      break;
    } catch {
      await sleep(200);
    }
  }

  mkdirSync(outDir, { recursive: true });
  const results = [];

  for (const run of RUNS) {
    for (const theme of run.themes) {
      const suffix = `${run.width}-${theme}`;
      const reactUrl = `${reactBase}${FORM_ROUTE}`;
      const vueUrl = `${vueBase}${FORM_ROUTE}`;
      const query = `?theme=${theme}`;

      const reactTab = await open();
      const left = await measure(reactTab, `${reactBase}/${query}#/forms/form-field`, run.width, run.pin, path.join(outDir, `react-${suffix}.png`));
      reactTab.ws.close();

      const vueTab = await open();
      const right = await measure(vueTab, `${vueBase}/${query}#/forms/form-field`, run.width, run.pin, path.join(outDir, `vue-${suffix}.png`));
      vueTab.ws.close();

      const result = {
        width: run.width,
        theme,
        form_pinned_width: run.pin,
        urls: { react: reactUrl, vue: vueUrl, theme: query },
        form_box: { react: left.box, vue: right.box },
        ...compare(left, right),
      };
      results.push(result);
      const ok = result.differing_selectors.length === 0 && result.cells_compared === result.cells_identical;
      console.log(
        `${suffix}: ${result.selectors_present_in_both} selectors in both, ${result.cells_identical}/${result.cells_compared} computed values identical ` +
          `(${ok ? 'same look' : 'DIFFERS'})`,
      );
      if (!ok) for (const row of result.differing_selectors) console.log('  ' + JSON.stringify(row));
    }
  }

  const failing = results.filter((r) => r.cells_compared !== r.cells_identical || r.differing_selectors.length > 0);
  const report = {
    generatedBy: 'gallery/compare/styles.mjs',
    reactBase,
    vueBase,
    runs: results,
    identical_runs: results.length - failing.length,
    runs_total: results.length,
  };
  writeFileSync(path.join(outDir, 'styles.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(`styles: ${report.identical_runs}/${report.runs_total} runs identical → ${path.join(outDir, 'styles.json')}`);
  if (failing.length > 0) process.exitCode = 1;
} finally {
  chrome.kill('SIGKILL');
}
