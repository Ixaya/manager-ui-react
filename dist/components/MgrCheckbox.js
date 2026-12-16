import { jsxs as o, jsx as e } from "react/jsx-runtime";
import { useRef as k, useEffect as g } from "react";
import { c as _ } from "../chunks/cx-BFx_MIdH.js";
import { u as v } from "../chunks/field-DMYDqTvq.js";
import { u as N } from "../chunks/ids-FY3T39z9.js";
/* empty css                       */
function w({
  id: i,
  name: n,
  value: t,
  checked: l = !1,
  onChange: d,
  disabled: s = !1,
  invalid: m = !1,
  indeterminate: a = !1,
  className: f,
  children: h
}) {
  const u = N(), c = v(`${u}-checkbox`), b = i ?? c.id, p = m || c.invalid, r = k(null);
  return g(() => {
    r.current && (r.current.indeterminate = a);
  }, [a]), /* @__PURE__ */ o("label", { className: _("mgr-checkbox", s && "mgr-checkbox--disabled", f), children: [
    /* @__PURE__ */ e(
      "input",
      {
        ref: r,
        id: b,
        className: "mgr-checkbox__input",
        type: "checkbox",
        name: n,
        value: t,
        checked: l,
        disabled: s,
        "aria-invalid": p || void 0,
        "aria-describedby": c.describedBy,
        onChange: (x) => d?.(x.target.checked)
      }
    ),
    /* @__PURE__ */ o("span", { className: "mgr-checkbox__box", "aria-hidden": "true", children: [
      /* @__PURE__ */ e("svg", { viewBox: "0 0 12 12", className: "mgr-checkbox__tick", focusable: "false", children: /* @__PURE__ */ e("path", { d: "M2.5 6.2 4.9 8.6 9.5 3.6", fill: "none", stroke: "currentColor", strokeWidth: "1.7", strokeLinecap: "round" }) }),
      /* @__PURE__ */ e("span", { className: "mgr-checkbox__dash" })
    ] }),
    /* @__PURE__ */ e("span", { className: "mgr-checkbox__label", children: h })
  ] });
}
export {
  w as MgrCheckbox
};
//# sourceMappingURL=MgrCheckbox.js.map
