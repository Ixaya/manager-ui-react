import { jsxs as n, jsx as d } from "react/jsx-runtime";
import { c as g } from "../chunks/cx-CcykAxZN.js";
function o({ tone: a = "neutral", dot: r = !1, className: e, children: s, ...m }) {
  return /* @__PURE__ */ n("span", { className: g("mgr-badge", `mgr-badge--${a}`, e), ...m, children: [
    r ? /* @__PURE__ */ d("span", { className: "mgr-badge__dot", "aria-hidden": "true" }) : null,
    s
  ] });
}
export {
  o as MgrBadge
};
