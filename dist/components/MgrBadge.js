import { jsxs as t, jsx as d } from "react/jsx-runtime";
import { c as g } from "../chunks/cx-BFx_MIdH.js";
/* empty css                       */
function c({ tone: r = "neutral", dot: a = !1, className: e, children: s, ...m }) {
  return /* @__PURE__ */ t("span", { ...m, className: g("mgr-badge", `mgr-badge--${r}`, e), children: [
    a && /* @__PURE__ */ d("span", { className: "mgr-badge__dot", "aria-hidden": "true" }),
    s
  ] });
}
export {
  c as MgrBadge
};
//# sourceMappingURL=MgrBadge.js.map
