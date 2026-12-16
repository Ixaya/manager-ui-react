import { jsxs as f, jsx as d } from "react/jsx-runtime";
import { useRef as $ } from "react";
import { c as u } from "../chunks/cx-BFx_MIdH.js";
import { u as y } from "../chunks/ids-FY3T39z9.js";
/* empty css                       */
function A({ tabs: l, value: c, onChange: g, label: p = "", className: h, children: s }) {
  const i = y(), m = $([]), r = l.map((e, t) => ({ tab: e, index: t })).filter((e) => !e.tab.disabled);
  function b(e, t, a = !0) {
    e.disabled || (g?.(e.id), a && requestAnimationFrame(() => m.current[t]?.focus()));
  }
  function _(e) {
    if (r.length === 0) return;
    const t = Math.max(
      0,
      r.findIndex((x) => x.tab.id === c)
    ), a = {
      ArrowRight: (t + 1) % r.length,
      ArrowLeft: (t - 1 + r.length) % r.length,
      Home: 0,
      End: r.length - 1
    };
    if (!(e.key in a)) return;
    e.preventDefault();
    const o = r[a[e.key] ?? 0];
    o && b(o.tab, o.index);
  }
  const n = c;
  return /* @__PURE__ */ f("div", { className: u("mgr-tabs", h), children: [
    /* @__PURE__ */ d("div", { className: "mgr-tabs__list", role: "tablist", "aria-label": p || void 0, onKeyDown: _, children: l.map((e, t) => /* @__PURE__ */ f(
      "button",
      {
        ref: (a) => {
          m.current[t] = a;
        },
        id: `${i}-tab-${e.id}`,
        className: u("mgr-tabs__tab", e.id === n && "mgr-tabs__tab--current"),
        type: "button",
        role: "tab",
        "aria-selected": e.id === n,
        "aria-controls": `${i}-panel-${e.id}`,
        tabIndex: e.id === n ? 0 : -1,
        disabled: e.disabled,
        onClick: () => b(e, t, !1),
        children: [
          e.label,
          e.badge !== void 0 && /* @__PURE__ */ d("span", { className: "mgr-tabs__badge", children: e.badge })
        ]
      },
      e.id
    )) }),
    /* @__PURE__ */ d(
      "div",
      {
        id: `${i}-panel-${n}`,
        className: "mgr-tabs__panel",
        role: "tabpanel",
        "aria-labelledby": `${i}-tab-${n}`,
        tabIndex: 0,
        children: typeof s == "function" ? s(n) : s
      }
    )
  ] });
}
export {
  A as MgrTabs
};
//# sourceMappingURL=MgrTabs.js.map
