import { jsxs as n, jsx as s } from "react/jsx-runtime";
import { forwardRef as y, useRef as I, useCallback as M, useEffect as j } from "react";
import { c as B } from "../chunks/cx-CcykAxZN.js";
import { u as E } from "../chunks/field-D0kr0Aqx.js";
import { u as F, a as L } from "../chunks/state-D-mntTxf.js";
const D = y(function({
  id: i,
  name: l,
  value: h,
  disabled: a = !1,
  invalid: u = !1,
  indeterminate: t = !1,
  checked: d,
  defaultChecked: m = !1,
  onChange: b,
  className: k,
  children: f,
  ...x
}, e) {
  const p = F(), o = E(`${p}-checkbox`), [g, _] = L(d, m, b), C = i ?? o.id, v = u || o.invalid, r = I(null), N = M(
    (c) => {
      r.current = c, typeof e == "function" ? e(c) : e && (e.current = c);
    },
    [e]
  );
  return j(() => {
    r.current && (r.current.indeterminate = t);
  }, [t]), /* @__PURE__ */ n("label", { className: B("mgr-checkbox", a && "mgr-checkbox--disabled", k), children: [
    /* @__PURE__ */ s(
      "input",
      {
        ref: N,
        id: C,
        type: "checkbox",
        className: "mgr-checkbox__input",
        name: l,
        value: h,
        checked: g,
        onChange: (c) => _(c.target.checked),
        disabled: a,
        "aria-invalid": v || void 0,
        "aria-describedby": o.describedBy,
        ...x
      }
    ),
    /* @__PURE__ */ n("span", { className: "mgr-checkbox__box", "aria-hidden": "true", children: [
      /* @__PURE__ */ s("svg", { viewBox: "0 0 12 12", className: "mgr-checkbox__tick", focusable: "false", children: /* @__PURE__ */ s("path", { d: "M2.5 6.2 4.9 8.6 9.5 3.6", fill: "none", stroke: "currentColor", strokeWidth: "1.7", strokeLinecap: "round" }) }),
      /* @__PURE__ */ s("span", { className: "mgr-checkbox__dash" })
    ] }),
    /* @__PURE__ */ s("span", { className: "mgr-checkbox__label", children: f })
  ] });
});
export {
  D as MgrCheckbox
};
