import { jsxs as d, jsx as r, Fragment as o } from "react/jsx-runtime";
import { c as N } from "../chunks/cx-CcykAxZN.js";
function t({
  title: a = "",
  subtitle: c = "",
  padding: n = "md",
  interactive: s = !1,
  header: l,
  actions: e,
  footer: m,
  className: i,
  children: _,
  ...g
}) {
  const h = !!(a || c || l || e);
  return /* @__PURE__ */ d(
    "section",
    {
      className: N("mgr-card", s && "mgr-card--interactive", n === "none" && "mgr-card--flush", i),
      ...g,
      children: [
        h ? /* @__PURE__ */ d("header", { className: "mgr-card__header", children: [
          /* @__PURE__ */ r("div", { className: "mgr-card__heading", children: l ?? /* @__PURE__ */ d(o, { children: [
            a ? /* @__PURE__ */ r("h3", { className: "mgr-card__title", children: a }) : null,
            c ? /* @__PURE__ */ r("p", { className: "mgr-card__subtitle", children: c }) : null
          ] }) }),
          e ? /* @__PURE__ */ r("div", { className: "mgr-card__actions", children: e }) : null
        ] }) : null,
        /* @__PURE__ */ r("div", { className: "mgr-card__body", children: _ }),
        m ? /* @__PURE__ */ r("footer", { className: "mgr-card__footer", children: m }) : null
      ]
    }
  );
}
export {
  t as MgrCard
};
