import { jsxs as u, jsx as i } from "react/jsx-runtime";
import { useRef as N } from "react";
import { c as f } from "../chunks/cx-CcykAxZN.js";
import { u as w, a as I } from "../chunks/state-D-mntTxf.js";
function D({ tabs: d, label: g = "", value: p, defaultValue: h, onChange: _, children: s, className: x }) {
  const l = w(), [a, $] = I(p, h ?? "", _), c = N([]), m = (e, t, n = !0) => {
    e.disabled || ($(e.id), n && c.current[t]?.focus());
  }, v = (e) => {
    const t = d.map((r, y) => ({ tab: r, index: y })).filter((r) => !r.tab.disabled);
    if (t.length === 0) return;
    const n = Math.max(
      0,
      t.findIndex((r) => r.tab.id === a)
    ), b = {
      ArrowRight: (n + 1) % t.length,
      ArrowLeft: (n - 1 + t.length) % t.length,
      Home: 0,
      End: t.length - 1
    };
    if (!(e.key in b)) return;
    e.preventDefault();
    const o = t[b[e.key] ?? 0];
    o && m(o.tab, o.index);
  };
  return /* @__PURE__ */ u("div", { className: f("mgr-tabs", x), children: [
    /* @__PURE__ */ i("div", { className: "mgr-tabs__list", role: "tablist", "aria-label": g || void 0, onKeyDown: v, children: d.map((e, t) => /* @__PURE__ */ u(
      "button",
      {
        ref: (n) => {
          c.current[t] = n;
        },
        id: `${l}-tab-${e.id}`,
        className: f("mgr-tabs__tab", e.id === a && "mgr-tabs__tab--current"),
        type: "button",
        role: "tab",
        "aria-selected": e.id === a,
        "aria-controls": `${l}-panel-${e.id}`,
        tabIndex: e.id === a ? 0 : -1,
        disabled: e.disabled,
        onClick: () => m(e, t, !1),
        children: [
          e.label,
          e.badge !== void 0 ? /* @__PURE__ */ i("span", { className: "mgr-tabs__badge", children: e.badge }) : null
        ]
      },
      e.id
    )) }),
    /* @__PURE__ */ i(
      "div",
      {
        id: `${l}-panel-${a}`,
        className: "mgr-tabs__panel",
        role: "tabpanel",
        "aria-labelledby": `${l}-tab-${a}`,
        tabIndex: 0,
        children: typeof s == "function" ? s(a) : s
      }
    )
  ] });
}
export {
  D as MgrTabs
};
