import { jsxs as e, Fragment as p, jsx as s } from "react/jsx-runtime";
import { c as f } from "../chunks/cx-CcykAxZN.js";
const g = 1e3;
function C({
  slot: d,
  registry: _,
  variant: i = "nav",
  label: h = "",
  emptyText: o = "",
  onSelect: r,
  className: u
}) {
  const a = [..._?.slots?.[d] ?? []].sort((l, t) => {
    const b = (l.order ?? g) - (t.order ?? g);
    return b !== 0 ? b : l.label.localeCompare(t.label);
  }), N = i === "nav", c = f("mgr-slot", `mgr-slot--${i}`, u), m = (l) => l.badge !== void 0 ? /* @__PURE__ */ s("span", { className: "mgr-slot__badge", children: l.badge }) : null, n = /* @__PURE__ */ e(p, { children: [
    /* @__PURE__ */ s("ul", { className: "mgr-slot__list", children: a.map((l) => /* @__PURE__ */ s("li", { className: "mgr-slot__item", children: l.href && !l.disabled ? /* @__PURE__ */ e("a", { className: "mgr-slot__link", href: l.href, onClick: () => r?.(l.id), children: [
      l.label,
      m(l)
    ] }) : l.href ? /* @__PURE__ */ s("span", { className: "mgr-slot__link mgr-slot__link--disabled", "aria-disabled": "true", children: l.label }) : /* @__PURE__ */ e(
      "button",
      {
        className: "mgr-slot__link",
        type: "button",
        disabled: l.disabled,
        onClick: () => r?.(l.id),
        children: [
          l.label,
          m(l)
        ]
      }
    ) }, `${l.module}:${l.id}`)) }),
    a.length === 0 && o ? /* @__PURE__ */ s("p", { className: "mgr-slot__empty", children: o }) : null
  ] });
  return N ? a.length === 0 ? null : /* @__PURE__ */ s("nav", { className: c, "aria-label": h || d, children: n }) : /* @__PURE__ */ s("div", { className: c, children: n });
}
export {
  C as MgrModuleSlot
};
