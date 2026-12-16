import { jsxs as d, Fragment as p, jsx as a } from "react/jsx-runtime";
import { createElement as u } from "react";
/* empty css                       */
const t = 1e3;
function j({
  slot: o,
  registry: g,
  variant: i = "nav",
  label: b = "",
  emptyText: r = "",
  onSelect: c,
  className: _
}) {
  const e = [...g?.slots?.[o] ?? []].sort((l, m) => {
    const n = (l.order ?? t) - (m.order ?? t);
    return n !== 0 ? n : l.label.localeCompare(m.label);
  }), s = i === "nav";
  if (s && e.length === 0) return null;
  const h = /* @__PURE__ */ d(p, { children: [
    /* @__PURE__ */ a("ul", { className: "mgr-slot__list", children: e.map((l) => /* @__PURE__ */ a("li", { className: "mgr-slot__item", children: l.href && !l.disabled ? /* @__PURE__ */ d("a", { className: "mgr-slot__link", href: l.href, onClick: () => c?.(l.id), children: [
      l.label,
      l.badge !== void 0 && /* @__PURE__ */ a("span", { className: "mgr-slot__badge", children: l.badge })
    ] }) : l.href ? /* @__PURE__ */ a("span", { className: "mgr-slot__link mgr-slot__link--disabled", "aria-disabled": "true", children: l.label }) : /* @__PURE__ */ d("button", { className: "mgr-slot__link", type: "button", disabled: l.disabled, onClick: () => c?.(l.id), children: [
      l.label,
      l.badge !== void 0 && /* @__PURE__ */ a("span", { className: "mgr-slot__badge", children: l.badge })
    ] }) }, `${l.module}:${l.id}`)) }),
    e.length === 0 && r && /* @__PURE__ */ a("p", { className: "mgr-slot__empty", children: r })
  ] });
  return u(
    s ? "nav" : "div",
    {
      className: ["mgr-slot", `mgr-slot--${i}`, _].filter(Boolean).join(" "),
      "aria-label": s ? b || o : void 0
    },
    h
  );
}
export {
  j as MgrModuleSlot
};
//# sourceMappingURL=MgrModuleSlot.js.map
