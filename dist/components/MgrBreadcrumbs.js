import { jsx as a } from "react/jsx-runtime";
/* empty css                       */
function d({ items: e, label: s = "Breadcrumb", className: m }) {
  return /* @__PURE__ */ a("nav", { className: ["mgr-breadcrumbs", m].filter(Boolean).join(" "), "aria-label": s, children: /* @__PURE__ */ a("ol", { className: "mgr-breadcrumbs__list", children: e.map((r, l) => {
    const c = l === e.length - 1;
    return /* @__PURE__ */ a("li", { className: "mgr-breadcrumbs__item", children: r.href && !c ? /* @__PURE__ */ a("a", { className: "mgr-breadcrumbs__link", href: r.href, children: r.label }) : /* @__PURE__ */ a("span", { className: "mgr-breadcrumbs__text", "aria-current": c ? "page" : void 0, children: r.label }) }, `${r.label}-${l}`);
  }) }) });
}
export {
  d as MgrBreadcrumbs
};
//# sourceMappingURL=MgrBreadcrumbs.js.map
