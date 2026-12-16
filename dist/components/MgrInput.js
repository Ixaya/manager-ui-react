import { jsxs as B, jsx as a } from "react/jsx-runtime";
import { forwardRef as F } from "react";
import { c as O } from "../chunks/cx-CcykAxZN.js";
import { u as P } from "../chunks/field-D0kr0Aqx.js";
import { u as R, a as V } from "../chunks/state-D-mntTxf.js";
const H = F(function({
  type: l = "text",
  size: o = "md",
  id: u,
  name: m,
  placeholder: c,
  autocomplete: p,
  disabled: e = !1,
  readonly: v = !1,
  invalid: f = !1,
  numeric: g = !1,
  prefix: r,
  suffix: n,
  prefixNode: t,
  suffixNode: s,
  value: h,
  defaultValue: _,
  onChange: x,
  className: I,
  style: b,
  ...C
}, y) {
  const j = R(), i = P(`${j}-input`), [q, M] = V(h, _ ?? "", x), N = u ?? i.id, d = f || i.invalid, S = r !== void 0 || t !== void 0, $ = n !== void 0 || s !== void 0;
  return /* @__PURE__ */ B(
    "div",
    {
      className: O(
        "mgr-input",
        `mgr-input--${o}`,
        d && "mgr-input--invalid",
        e && "mgr-input--disabled",
        g && "mgr-input--numeric",
        I
      ),
      style: b,
      children: [
        S ? /* @__PURE__ */ a("span", { className: "mgr-input__affix", "aria-hidden": "true", children: t ?? r }) : null,
        /* @__PURE__ */ a(
          "input",
          {
            ref: y,
            id: N,
            value: q ?? "",
            onChange: (w) => M(w.target.value),
            className: "mgr-input__native",
            type: l,
            name: m,
            placeholder: c,
            autoComplete: p,
            disabled: e,
            readOnly: v,
            "aria-invalid": d || void 0,
            "aria-describedby": i.describedBy,
            "aria-required": i.required || void 0,
            ...C
          }
        ),
        $ ? /* @__PURE__ */ a("span", { className: "mgr-input__affix", "aria-hidden": "true", children: s ?? n }) : null
      ]
    }
  );
});
export {
  H as MgrInput
};
