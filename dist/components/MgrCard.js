import { jsxs as d, jsx as r, Fragment as h } from "react/jsx-runtime";
import { c as N } from "../chunks/cx-BFx_MIdH.js";
/* empty css                       */
function v({
  title: a = "",
  subtitle: c = "",
  padding: n = "md",
  interactive: l = !1,
  header: m,
  actions: e,
  footer: s,
  className: i,
  children: o,
  ..._
}) {
  const g = !!(a || c || m || e);
  return /* @__PURE__ */ d(
    "section",
    {
      ..._,
      className: N("mgr-card", l && "mgr-card--interactive", n === "none" && "mgr-card--flush", i),
      children: [
        g && /* @__PURE__ */ d("header", { className: "mgr-card__header", children: [
          /* @__PURE__ */ r("div", { className: "mgr-card__heading", children: m ?? /* @__PURE__ */ d(h, { children: [
            a && /* @__PURE__ */ r("h3", { className: "mgr-card__title", children: a }),
            c && /* @__PURE__ */ r("p", { className: "mgr-card__subtitle", children: c })
          ] }) }),
          e && /* @__PURE__ */ r("div", { className: "mgr-card__actions", children: e })
        ] }),
        /* @__PURE__ */ r("div", { className: "mgr-card__body", children: o }),
        s && /* @__PURE__ */ r("footer", { className: "mgr-card__footer", children: s })
      ]
    }
  );
}
export {
  v as MgrCard
};
//# sourceMappingURL=MgrCard.js.map
