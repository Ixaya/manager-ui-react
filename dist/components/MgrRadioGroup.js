import { jsxs as c, jsx as o } from "react/jsx-runtime";
import { useMemo as _ } from "react";
import { u as x } from "../chunks/ids-FY3T39z9.js";
import { R as j } from "../chunks/radioGroup-CJnmS55f.js";
/* empty css                       */
function G({
  legend: p,
  hint: i,
  error: r = null,
  name: u,
  value: n,
  onChange: d,
  disabled: e = !1,
  required: g = !1,
  className: f,
  children: v
}) {
  const a = x(), s = u ?? `${a}-radio`, t = i ? `${a}-hint` : void 0, l = r ? `${a}-error` : void 0, m = [t, l].filter(Boolean).join(" ") || void 0, h = _(
    () => ({
      name: s,
      value: n,
      invalid: !!r,
      describedBy: m,
      disabled: e,
      select: (N) => {
        e || d?.(N);
      }
    }),
    [s, n, r, m, e, d]
  );
  return /* @__PURE__ */ c(
    "fieldset",
    {
      className: ["mgr-radio-group", f].filter(Boolean).join(" "),
      disabled: e,
      "aria-invalid": r ? "true" : void 0,
      children: [
        /* @__PURE__ */ c("legend", { className: "mgr-radio-group__legend", children: [
          p,
          g && /* @__PURE__ */ o("span", { className: "mgr-radio-group__required", "aria-hidden": "true", children: "*" })
        ] }),
        /* @__PURE__ */ o(j.Provider, { value: h, children: /* @__PURE__ */ o("div", { className: "mgr-radio-group__items", children: v }) }),
        i && /* @__PURE__ */ o("p", { id: t, className: "mgr-hint", children: i }),
        r && /* @__PURE__ */ o("p", { id: l, className: "mgr-error", role: "alert", children: r })
      ]
    }
  );
}
export {
  G as MgrRadioGroup
};
//# sourceMappingURL=MgrRadioGroup.js.map
