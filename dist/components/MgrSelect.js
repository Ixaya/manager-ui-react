import { jsxs as a, jsx as r } from "react/jsx-runtime";
import { forwardRef as I } from "react";
import { c as M } from "../chunks/cx-CcykAxZN.js";
import { u as N } from "../chunks/field-D0kr0Aqx.js";
import { u as S, a as j } from "../chunks/state-D-mntTxf.js";
const L = I(function({
  id: i,
  name: l,
  size: o = "md",
  placeholder: s,
  disabled: t = !1,
  invalid: c = !1,
  required: d = !1,
  value: n,
  defaultValue: u,
  onChange: m,
  className: f,
  children: v,
  ...g
}, h) {
  const p = S(), e = N(`${p}-select`), [b, x] = j(n, u ?? "", m), C = i ?? e.id, _ = c || e.invalid, k = d || e.required;
  return /* @__PURE__ */ a("div", { className: M("mgr-select", `mgr-select--${o}`, t && "mgr-select--disabled", f), children: [
    /* @__PURE__ */ a(
      "select",
      {
        ref: h,
        id: C,
        value: b ?? "",
        onChange: (q) => x(q.target.value),
        className: "mgr-select__native",
        name: l,
        disabled: t,
        "aria-invalid": _ || void 0,
        "aria-describedby": e.describedBy,
        "aria-required": k || void 0,
        ...g,
        children: [
          s ? /* @__PURE__ */ r("option", { value: "", disabled: !0, children: s }) : null,
          v
        ]
      }
    ),
    /* @__PURE__ */ r("svg", { className: "mgr-select__chevron", viewBox: "0 0 16 16", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ r("path", { d: "M4 6.5 8 10.5 12 6.5", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }) })
  ] });
});
export {
  L as MgrSelect
};
