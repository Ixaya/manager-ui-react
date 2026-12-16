import { jsxs as n, jsx as d } from "react/jsx-runtime";
import { useMemo as f } from "react";
import { F as g } from "../chunks/field-DMYDqTvq.js";
import { u } from "../chunks/ids-FY3T39z9.js";
/* empty css                       */
function b({ label: s, hint: o, error: e = null, required: r = !1, id: c, children: h }) {
  const l = u(), i = c ?? `${l}-control`, a = o ? `${l}-hint` : void 0, t = e ? `${l}-error` : void 0, m = [a, t].filter(Boolean).join(" ") || void 0, p = f(
    () => ({ id: i, describedBy: m, invalid: !!e, required: r }),
    [i, m, e, r]
  );
  return /* @__PURE__ */ n("div", { className: "mgr-field", children: [
    /* @__PURE__ */ n(g.Provider, { value: p, children: [
      s && /* @__PURE__ */ n("label", { className: "mgr-label", htmlFor: i, children: [
        s,
        r && /* @__PURE__ */ d("span", { className: "mgr-label__required", "aria-hidden": "true", children: "*" })
      ] }),
      h
    ] }),
    o && /* @__PURE__ */ d("p", { id: a, className: "mgr-hint", children: o }),
    e && /* @__PURE__ */ d("p", { id: t, className: "mgr-error", role: "alert", children: e })
  ] });
}
export {
  b as MgrFormField
};
//# sourceMappingURL=MgrFormField.js.map
