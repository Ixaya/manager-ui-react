import { jsxs as c, jsx as n, Fragment as C } from "react/jsx-runtime";
import { useRef as i, useState as M, useCallback as E, Fragment as F } from "react";
import { c as m } from "../chunks/cx-CcykAxZN.js";
import { u as K } from "../chunks/useClickOutside-D7vOsj95.js";
function B({
  items: b,
  label: h = "Actions",
  align: k = "start",
  hideChevron: w = !1,
  trigger: _,
  onSelect: y,
  className: D
}) {
  const f = i(null), l = i(null), d = i(null), [o, p] = M(!1), a = () => Array.from(d.current?.querySelectorAll('[role="menuitem"]:not([disabled])') ?? []), t = E((e = !0) => {
    p(!1), e && l.current?.focus();
  }, []);
  K(f, o, () => t(!1), l);
  const u = (e) => {
    p(!0), e && window.setTimeout(() => a()[0]?.focus(), 0);
  }, s = (e) => {
    const r = a();
    r.length !== 0 && r[(e + r.length) % r.length]?.focus();
  }, x = (e) => {
    const r = a(), g = r.indexOf(document.activeElement);
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault(), s(g + 1);
        break;
      case "ArrowUp":
        e.preventDefault(), s(g - 1);
        break;
      case "Home":
        e.preventDefault(), s(0);
        break;
      case "End":
        e.preventDefault(), s(r.length - 1);
        break;
      case "Escape":
        e.preventDefault(), t();
        break;
      case "Tab":
        t(!1);
        break;
    }
  }, A = (e) => {
    e.disabled || (y?.(e.id), t());
  }, N = (e) => {
    (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") && !o && (e.preventDefault(), u(!0)), e.key === "ArrowUp" && !o && (e.preventDefault(), u(!1), window.setTimeout(() => s(a().length - 1), 0));
  };
  return /* @__PURE__ */ c("div", { ref: f, className: m("mgr-menu", D), children: [
    /* @__PURE__ */ n(
      "button",
      {
        ref: l,
        className: "mgr-menu__trigger",
        type: "button",
        "aria-haspopup": "menu",
        "aria-expanded": o,
        onClick: () => o ? t() : u(!0),
        onKeyDown: N,
        children: _ ?? /* @__PURE__ */ c(C, { children: [
          h,
          w ? null : /* @__PURE__ */ n("svg", { className: "mgr-menu__chevron", viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ n("path", { d: "M4 6.5 8 10.5 12 6.5", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }) })
        ] })
      }
    ),
    o ? /* @__PURE__ */ n("ul", { ref: d, className: m("mgr-menu__list", `mgr-menu__list--${k}`), role: "menu", onKeyDown: x, children: b.map((e) => /* @__PURE__ */ c(F, { children: [
      e.separatorBefore ? /* @__PURE__ */ n("li", { className: "mgr-menu__separator", role: "separator" }) : null,
      /* @__PURE__ */ n("li", { role: "none", children: /* @__PURE__ */ n(
        "button",
        {
          className: m("mgr-menu__item", e.danger && "mgr-menu__item--danger"),
          type: "button",
          role: "menuitem",
          disabled: e.disabled,
          tabIndex: -1,
          onClick: () => A(e),
          children: e.label
        }
      ) })
    ] }, e.id)) }) : null
  ] });
}
export {
  B as MgrMenu
};
