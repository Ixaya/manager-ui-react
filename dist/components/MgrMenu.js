import { jsxs as f, jsx as t, Fragment as C } from "react/jsx-runtime";
import { useRef as m, useState as k, useEffect as K, Fragment as v } from "react";
import { c as d } from "../chunks/cx-BFx_MIdH.js";
import { u as B } from "../chunks/useClickOutside-D9mly_eE.js";
import { u as T } from "../chunks/useEnterTransition-BgsKLfSX.js";
/* empty css                       */
function I({
  items: _,
  label: y = "Actions",
  trigger: w,
  align: D = "start",
  hideChevron: x = !1,
  onSelect: A,
  className: E
}) {
  const p = m(null), u = m(null), g = m(null), [n, b] = k(!1), [l, h] = k("none"), O = T(n, "mgr-menu");
  B(p, n, () => o(!1), u);
  const c = () => Array.from(g.current?.querySelectorAll('[role="menuitem"]:not([disabled])') ?? []);
  K(() => {
    if (!n) return;
    const e = c();
    l === "first" && e[0]?.focus(), l === "last" && e[e.length - 1]?.focus(), h("none");
  }, [n, l]);
  function i(e) {
    n || (b(!0), h(e));
  }
  function o(e = !0) {
    n && (b(!1), e && u.current?.focus());
  }
  function s(e) {
    const r = c();
    if (r.length === 0) return;
    const a = (e + r.length) % r.length;
    r[a]?.focus();
  }
  function N(e) {
    const r = c(), a = r.indexOf(document.activeElement);
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault(), s(a + 1);
        break;
      case "ArrowUp":
        e.preventDefault(), s(a - 1);
        break;
      case "Home":
        e.preventDefault(), s(0);
        break;
      case "End":
        e.preventDefault(), s(r.length - 1);
        break;
      case "Escape":
        e.preventDefault(), o();
        break;
      case "Tab":
        o(!1);
        break;
    }
  }
  function F(e) {
    e.disabled || (A?.(e.id), o());
  }
  function M(e) {
    (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") && (n || (e.preventDefault(), i("first"))), e.key === "ArrowUp" && !n && (e.preventDefault(), i("last"));
  }
  return /* @__PURE__ */ f("div", { ref: p, className: d("mgr-menu", E), children: [
    /* @__PURE__ */ t(
      "button",
      {
        ref: u,
        className: "mgr-menu__trigger",
        type: "button",
        "aria-haspopup": "menu",
        "aria-expanded": n,
        onClick: () => n ? o() : i("first"),
        onKeyDown: M,
        children: w ?? /* @__PURE__ */ f(C, { children: [
          y,
          !x && /* @__PURE__ */ t("svg", { className: "mgr-menu__chevron", viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ t("path", { d: "M4 6.5 8 10.5 12 6.5", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }) })
        ] })
      }
    ),
    n && /* @__PURE__ */ t(
      "ul",
      {
        ref: g,
        className: d("mgr-menu__list", `mgr-menu__list--${D}`, O),
        role: "menu",
        onKeyDown: N,
        children: _.map((e) => /* @__PURE__ */ f(v, { children: [
          e.separatorBefore && /* @__PURE__ */ t("li", { className: "mgr-menu__separator", role: "separator" }),
          /* @__PURE__ */ t("li", { role: "none", children: /* @__PURE__ */ t(
            "button",
            {
              className: d("mgr-menu__item", e.danger && "mgr-menu__item--danger"),
              type: "button",
              role: "menuitem",
              disabled: e.disabled,
              tabIndex: -1,
              onClick: () => F(e),
              children: e.label
            }
          ) })
        ] }, e.id))
      }
    )
  ] });
}
export {
  I as MgrMenu
};
//# sourceMappingURL=MgrMenu.js.map
